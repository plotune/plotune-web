#!/usr/bin/env python3
"""Moves the files of a Plotune workspace between Plotune's storage and the workspace's own bucket.

    PLOTUNE_TOKEN=pwt_... python3 plotune-move-files.py --workspace <workspace id> --to own        # to your bucket
    PLOTUNE_TOKEN=pwt_... python3 plotune-move-files.py --workspace <workspace id> --to plotune    # back to Plotune

The workspace id is in the address of the workspace: www.plotune.net/workspaces/<workspace id>.
The token is a workspace API token with Workspace: Read, Files: Upload and edit, and Files: Delete, for all projects (or those you
want to move). The files go through this computer, not through Plotune's servers. Each file opens from the old place until its
copy is complete and checked; only then is the old copy deleted. Stop it at any time and start it again: it goes on with what is left.

Python 3.9 or later, no packages. Documentation: https://www.plotune.net/docs/own-storage
"""
import argparse
import concurrent.futures
import http.client
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = os.environ.get("PLOTUNE_API", "https://api.plotune.net")
FILES = os.environ.get("PLOTUNE_FILES", "https://files.plotune.net")
AGENT = "plotune-move-files/1"
CLAIM_SECONDS = 600  # a claim lasts 15 minutes
PASSES = 3           # over a project, while files fail
AT_ONCE = 4          # files copied at the same time
BROKEN = (OSError, http.client.HTTPException)  # a connection that failed or was cut


class Refused(Exception):
    def __init__(self, status, code, message):
        super().__init__(message or code)
        self.status, self.code = status, code


def call(method, url, token, body=None):
    """One request to Plotune, tried again when the network or the service fails."""
    data = None if body is None else json.dumps(body).encode()
    headers = {"Authorization": f"Bearer {token}", "User-Agent": AGENT, "Content-Type": "application/json"}
    for wait in (2, 5, 15, 60, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data, headers, method=method), timeout=120) as answer:
                return json.load(answer)
        except urllib.error.HTTPError as error:
            try:
                said = json.load(error).get("error", {})
            except ValueError:
                said = {}
            if error.code not in (429, 500, 502, 503, 504) or wait is None:
                raise Refused(error.code, said.get("code", f"http_{error.code}"), said.get("message", "")) from None
        except BROKEN as error:
            if wait is None:
                raise Refused(0, "network", f"{url}: {error}") from None
        time.sleep(wait)


class Project:
    def __init__(self, token, project_id):
        self.token, self.id, self.claim, self.since = token, project_id, None, 0

    def post(self, path, body):
        for again in (True, False):
            if not self.claim or time.monotonic() - self.since > CLAIM_SECONDS:
                self.claim = call("POST", f"{API}/v1/tokens/exchange", self.token, {"service": "files", "projectId": self.id})["token"]
                self.since = time.monotonic()
            try:
                return call("POST", f"{FILES}/v1/projects/{self.id}/moves{path}", self.claim, body)
            except Refused as error:
                if error.status != 401 or not again:
                    raise
                self.claim = None


def copy(source, target, size, headers=None, offset=None):
    """Streams one object, or `size` bytes of it from `offset`, from one address to another."""
    read = {"User-Agent": AGENT, "Accept-Encoding": "identity"}
    if offset is not None:
        read["Range"] = f"bytes={offset}-{offset + size - 1}"
    with urllib.request.urlopen(urllib.request.Request(source, headers=read), timeout=120) as body:
        if int(body.headers.get("Content-Length", -1)) != size:
            raise OSError(f"the old copy has {body.headers.get('Content-Length')} bytes, not {size}")
        # An empty body is sent as bytes: a stream without content would go out without a length.
        request = urllib.request.Request(target, body if size else b"", {**(headers or {}), "User-Agent": AGENT, "Content-Length": str(size),
                                                                          "Content-Type": "application/octet-stream"}, method="PUT")
        try:
            with urllib.request.urlopen(request, timeout=600):
                pass
        except urllib.error.HTTPError as error:
            # 412: an earlier try had put it there already.
            if error.code != 412:
                raise OSError(f"the new place answered {error.code}") from None


def move(project, item):
    """Copies the objects of one version. The check of what arrived is Plotune's, so a failure here only says why."""
    for part in item["copies"]:
        copy(part["from"], part["to"], part["size"], part["headers"])
    parts = item.get("multipart")
    if not parts:
        return
    for first in range(1, parts["parts"] + 1, 20):
        numbers = list(range(first, min(first + 20, parts["parts"] + 1)))
        for attempt in range(3):
            # Asked for again after a failure: the addresses last an hour.
            answer = project.post("/parts", {"id": item["id"], "parts": numbers})
            try:
                for one in answer["urls"]:
                    copy(answer["from"], one["url"], one["size"], offset=one["offset"])
                    numbers = [n for n in numbers if n != one["part"]]
                break
            except BROKEN:
                if attempt == 2:
                    raise
                time.sleep(5)


def run(token, project_id, name, to):
    project = Project(token, project_id)
    print(f"\n{name}")
    with concurrent.futures.ThreadPoolExecutor(AT_ONCE) as pool:
        for _ in range(PASSES):
            failed, cursor, left, waiting = {}, None, 0, 0
            while True:
                page = project.post("", {"to": to, "cursor": cursor})
                left, cursor = page.get("left", left), page["next"]
                waiting += page.get("waiting", 0)
                if cursor is None:
                    break
                work = {pool.submit(move, project, item): item for item in page["items"]}
                if not work:
                    continue
                reasons = {}
                for done in concurrent.futures.as_completed(work):
                    item, error = work[done], done.exception()
                    label = "/".join(filter(None, [item["folder"], item["name"]])) + (f" (version {item['version']})" if item["version"] > 1 else "")
                    if error is None:
                        print(f"  {label}")
                    elif not isinstance(error, (*BROKEN, Refused)):
                        raise error
                    reasons[item["id"]] = f"{label}: {error or 'the copy did not arrive'}"
                for item_id in project.post("/complete", {"ids": list(reasons)})["again"]:
                    failed[item_id] = reasons[item_id]
            if not failed:
                break
    for reason in failed.values():
        print(f"  Not moved: {reason}", file=sys.stderr)
    if waiting:
        print(f"  {waiting} saved Nexus workspaces were moved a short time ago. They can move back after an hour.", file=sys.stderr)
    print(f"  Done, {left} left." if left else "  Done.")
    return left


def main():
    # A name may hold characters that the console or a log file cannot show.
    sys.stdout.reconfigure(errors="replace")
    sys.stderr.reconfigure(errors="replace")
    options = argparse.ArgumentParser(description="Moves a workspace's files between Plotune's storage and its own bucket.")
    options.add_argument("--workspace", required=True, help="the workspace id, from its address: www.plotune.net/workspaces/<workspace id>")
    options.add_argument("--to", choices=("own", "plotune"), required=True, help="own: to your bucket; plotune: back to Plotune")
    options.add_argument("--project", help="only the project with this id")
    chosen = options.parse_args()
    token = os.environ.get("PLOTUNE_TOKEN", "").strip()
    if not token:
        sys.exit("Set PLOTUNE_TOKEN to a workspace API token.")
    try:
        projects = [p for p in call("GET", f"{API}/v1/workspaces/{urllib.parse.quote(chosen.workspace, safe='')}", token)["projects"] if chosen.project in (None, p["id"])]
        if not projects:
            sys.exit("No such project in this workspace.")
        left = 0
        for project in projects:
            try:
                left += run(token, project["id"], project["name"], chosen.to)
            except Refused as error:
                if error.code != "permission_missing":
                    raise
                print("  Left out: the token is not for this project.")
    except Refused as error:
        sys.exit(f"Stopped: {error}")
    except KeyboardInterrupt:
        sys.exit("\nStopped. Start it again to go on.")
    if left:
        sys.exit("Some files were not moved. Start it again later to go on.")


if __name__ == "__main__":
    main()
