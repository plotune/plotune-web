# Plotune MCP connector

[← Documentation](https://www.plotune.net/docs)

Connector



One MCP server that gives your AI app the tools of Plotune RMS, Stream and Nexus, with your own account and role.

## What it is

```
https://mcp.plotune.net/mcp
```

Every project has RMS, Stream and Nexus.

| Product | Tools for |
| --- | --- |
| RMS | Requirements, test cases, verification, traceability and baselines. |
| Stream | Event history and analytics of your systems: queries, funnels, dashboards. |
| Nexus | Cloud test sessions on Nexus Edges and the devices attached to them (CAN, UART, XCP, DDS and more). |

## Connect

### Claude

Add Plotune from the [connector directory](https://claude.ai/directory/plotune), or add a custom connector with the URL above.

### Claude Code

```
claude mcp add --transport http plotune https://mcp.plotune.net/mcp
```

### ChatGPT

Open [Plugins](https://chatgpt.com/plugins) and search for Plotune, or choose the plus button, then  Add custom MCP server , and enter the URL above.

### Other MCP clients

Any client that supports remote MCP servers over HTTP with OAuth sign-in can use the same URL.

## Work with recordings in the chat

In ChatGPT and Claude, the connector can open Bridge Web inside the conversation, where you and the assistant plot signals, read values and make calculations together. See [Plotune in ChatGPT and Claude](https://www.plotune.net/docs/workspace/chat-view).

## Sign in and access

- The first connection opens a Plotune sign-in. You sign in with your Plotune account; no API key is needed.

- You choose  Read only  (preselected) or  Full access  (preselected when your account has no workspace yet). The choice applies to all your workspaces, including ones you join later.

- If your account has no workspace yet, allowing the connection creates  My workspace  with a  First project .

- Your role in each workspace still limits every call. A Viewer can only read, even with Full access.

- A connection lasts up to 90 days; then you sign in again.

- To change or end it, open [Apps](https://www.plotune.net/docs/console#apps) in a workspace: choose  Read only  or  Full access , or  Disconnect .

## Projects

Start with `plotune_projects_list`. It lists your workspaces, projects, your role and the products of each project.

Every other tool takes `project_id`. You may leave it out only when exactly one of your projects has that product; with several, it is required for reads and changes alike.

## Finding past test runs

| Tool | Finds |
| --- | --- |
| test_executions_list | Test runs, filtered by requirement, test case, product, result, method and maturity level. |
| test_executions_get | One run with its result and evidence. |
| verification_summary | Each requirement as Verified, Failed or Not Verified. |
| files_list | Recordings and evidence files of the project, newest first. |
| events_query | Events of a device or session in a time range. |
| nexus_list_sessions | Bench sessions of the project. |

A worked example is in [Finding past hardware test runs with an AI agent over MCP](https://www.plotune.net/research/articles/find-past-hardware-test-runs-with-mcp).

## Copying an RMS project

To try something without touching the original, add a new project in the console and ask your AI app to copy the RMS data into it (`projects_copy`). The app sees a new project within 15 minutes. You need to be an Owner or Admin.

- The copy has every requirement, test, run, baseline and approval with its history. The original does not change, and the two are not connected afterwards.

- History, approvals and baselines that came with the copy are marked  Copied ; `projects_origin` says from which project, when and by whom.

- Roles set in RMS are not copied, and links to evidence open the files of the original project.

- A large project can take several days, because each day has a limit. It goes on by itself, and until it is complete the new project shows no data.

## Calling tools from code

Every tool follows the same rules, so a script, such as one written by the code mode of Claude Code, Codex or OpenCode, needs one way to read results, errors, lists, jobs and times.

| Part | Rule |
| --- | --- |
| Results | Every tool publishes an outputSchema. A successful call returns the whole result as structuredContent, and the same object as JSON text. |
| Errors | A failed call has isError: true and no structuredContent. Its text is {"error": {"code", "message", "field"?, "tip"?, "details"?}}; field names the input at fault. |
| Lists | A list returns items and nextCursor, which is null on the last page. Pass it as cursor for the next page. |
| Jobs | Every job answer has done and outcome: null until done, then succeeded, failed, cancelled, timed_out or lost. Status tools take wait_s, up to 50 seconds, and answer when the job is done or the wait ends. |
| nexus_exec | Waits for the command up to 50 seconds and returns its final status. A longer command answers done: false with its job_id. With run_in_background: true it answers at once. |
| Ids | workspace_id (workspaceId in RMS) is always a workspace and project_id a project, as plotune_projects_list lists them. |
| Times and limits | Points in time are ISO 8601 UTC, named *_at (*At in RMS). Durations are seconds, named *_s. A limit of null means no limit. |

## Safety

- Every tool is marked as read-only, changing data, or destructive. Tools that change data or control test hardware carry those marks, so your AI app can ask you before it runs them.

- A read-only connection is not offered any tool that changes data in Plotune, and the products refuse changes from it.

- In RMS, every change made through the connector is recorded in the audit trail as an agent action on your behalf, with the connection that made it.

## Limits

- Tool calls are not charged credits. Work they start is metered as usual, for example Nexus session time.

- Per-workspace rate limits are being introduced. Once they apply, a call over a limit gets HTTP 429 with a `Retry-After` header in seconds.

## Troubleshooting

| You see | What to do |
| --- | --- |
| 401 or "authorization required" | The connection expired or was revoked. Reconnect and sign in again. |
| project_required | Several projects have that product. Pass one of the listed project_id values. |
| project_not_found | The id is wrong or not yours. Call plotune_projects_list again. |
| no_access | You lost access to that project or product. Ask a workspace Owner or Admin. |
| A tool is missing | You have no project yet, or the connection is read-only. |
| unavailable | That product is temporarily down. Retry later; the other products keep working. |
| 429 | A rate limit was reached. Wait for the Retry-After seconds, then retry. |

## Support and privacy

Write to contact@plotune.net. What the connector stores and who receives it is in the [privacy policy](https://www.plotune.net/privacy#ai-apps).

Source: https://www.plotune.net/docs/mcp
