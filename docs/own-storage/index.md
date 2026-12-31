# Keep files in your own bucket

[← Documentation](https://www.plotune.net/docs)

Files



On Plus and Enterprise, a workspace can keep its files in storage you own: Amazon S3, Cloudflare R2 or another S3-compatible service.

## What goes there

- Every new file, in all projects of the workspace, and the saved workspaces of Nexus sessions. A new version goes where its file is.

- These files do not count toward the storage of your plan. Your provider bills you for them, and backups are yours to make.

- Files move directly between your browser or app and the bucket. Plotune keeps their names, sizes, folders, notes and links, and the bucket key, encrypted.

- Plotune keeps container images, files on their way to a test device, and download copies made by Nexus.

- Files uploaded before stay with Plotune and keep working until you [move them](https://www.plotune.net/docs/own-storage/#move).

## Prepare the bucket

- Create a private bucket for Plotune alone. Do not add rules that delete or archive objects. One rule helps: remove unfinished multipart uploads after 7 days.

- Create a key that reaches only this bucket. On Cloudflare R2, create an API token with  Object Read & Write  for the bucket. On Amazon S3, create a user with this policy:

```
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::YOUR-BUCKET"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject", "s3:DeleteObject",
                 "s3:AbortMultipartUpload", "s3:ListMultipartUploadParts"],
      "Resource": "arn:aws:s3:::YOUR-BUCKET/*"
    }
  ]
}
```

- Set the CORS rules, so that Plotune in your browser may use the bucket. For Plotune Desk, add `tauri://localhost` to the origins.

```
[
  {
    "AllowedOrigins": ["https://www.plotune.net", "https://plotune.net", "https://bridge.plotune.net"],
    "AllowedMethods": ["GET", "PUT"],
    "AllowedHeaders": ["content-type", "if-none-match", "if-match", "range"],
    "ExposeHeaders": ["etag", "content-range", "content-length"],
    "MaxAgeSeconds": 3600
  }
]
```

On Cloudflare R2 they are in the bucket's  Settings ,  CORS Policy ; on Amazon S3 in  Permissions ,  Cross-origin resource sharing (CORS) .

Another S3-compatible service works too, also one you run yourself, when it has a public name with https on port 443 and a valid certificate. Plotune checks every upload from its own servers, so a service that only your network can reach does not work. Plain http is refused.

## Connect it

On a computer, the Owner opens  More ,  Settings  and chooses  Connect a bucket  beside  File storage .

| Field | Amazon S3 | Cloudflare R2 |
| --- | --- | --- |
| Address | https://s3.<region>.amazonaws.com | https://<account id>.r2.cloudflarestorage.com, or https://<account id>.eu.r2.cloudflarestorage.com for a bucket in the EU jurisdiction |
| Region | Such as eu-central-1 | Leave it empty |
| Bucket | The bucket name | The bucket name |
| Folder | Optional: files go under it | Optional: files go under it |

Plotune then tries an upload, a download, a large upload and a delete with small test files, and connects the bucket only when all of them work. The secret key is never shown again. To replace a key, choose  Change  and enter the new one with the same bucket.

## Move your files

A small Python script moves the files that are still with Plotune to your bucket, or back. It runs on your computer and needs Python 3.9 or later, nothing else.

- [Download plotune-move-files.py](https://www.plotune.net/tools/plotune-move-files.py).

- Create a [workspace API token](https://www.plotune.net/docs/api-tokens) for all projects with  Workspace: Read ,  Files: Upload and edit  and  Files: Delete .

- Copy the workspace id: open the workspace in your browser, and it is the part of the address after `/workspaces/`.

- Run it where the connection is fast, since the files pass through that computer:

```
export PLOTUNE_TOKEN=pwt_...
python3 plotune-move-files.py --workspace <workspace id> --to own
```

In Windows PowerShell:

```
$env:PLOTUNE_TOKEN = "pwt_..."
py plotune-move-files.py --workspace <workspace id> --to own
```

- Revoke the token when it is done.

- People can work meanwhile. A file opens from the old place until its copy is complete and checked; then the old copy is deleted. Links, versions and folders stay the same.

- You can stop the script and start it again: it goes on with what is left.

- `--to plotune` moves the files back, as far as your plan has room. `--project <project id>` moves one project only.

### To another bucket of yours

- Copy everything with your own tool, under the same names and in the same folder, for example `rclone copy old:bucket/folder new:bucket/folder`.

- In  Settings , choose  Change , enter the new bucket and choose  I copied them to the new bucket . Plotune looks for every file there first and names what is missing.

- Files uploaded between the copy and the change are missing at first: copy again, then choose  Change .

## Disconnect it

- Disconnect  in  Settings  deletes the key at Plotune. Nothing in your bucket is changed or deleted. New files go to Plotune again.

- Files in the bucket no longer open in Plotune. To keep them open, first move them with `--to plotune`.

- Connect the same bucket and folder within 30 days and they are back, with their versions and links. After 30 days Plotune forgets them; the objects stay in your bucket.

- A change to Free or Go disconnects the bucket in the same way. Move your files back before it.

- While the bucket is disconnected, a Nexus session with a workspace saved there does not start with that workspace. Choose another name or none.

## Good to know

- Deleting a file in Plotune deletes it in the bucket. A file you delete or change in the bucket itself is lost to Plotune.

- If the bucket does not answer, its files do not open and uploads fail. They are never sent to Plotune's storage instead.

- The signal view inside an AI chat cannot open files from your bucket yet. The Files page, Bridge Web and the assistant's file tools can.

## Troubleshooting

| You see | What to do |
| --- | --- |
| The bucket refused to look for files (403) | The key may not list the bucket, or the key, bucket name or region is wrong. On Amazon S3 check s3:ListBucket. |
| The bucket refused an upload, a download or to delete a file (403) | The key lacks that permission. |
| There is no bucket with this name at that address | Check the bucket name. The address must not contain it. |
| The bucket is in another region or at another address | Use the address and region the bucket was created in. |
| No usable answer from the address | It needs a public name with https on port 443 and a valid certificate. An address in your own network does not work. |
| The bucket does not let this page in | The CORS rules are missing or incomplete. A change can take a few minutes to apply: wait, then try again. |

Source: https://www.plotune.net/docs/own-storage
