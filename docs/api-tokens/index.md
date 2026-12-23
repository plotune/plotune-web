# Workspace API tokens

[← Documentation](https://www.plotune.net/docs)

Automation



Access for scripts and CI jobs that belongs to the workspace, not to a person, with only the permissions you give it.

## Create a token

- In your workspace, open  More ,  Tokens  and choose  New token , on a computer. Only the owner creates and revokes tokens; admins see the list.

- Name it, then choose when it expires (30, 90 or 365 days), its  Projects  (all or only some) and what it  Can do .

- The token is shown once. Copy it and store it in your CI secrets or a password manager, never in code.

- A workspace has at most 10 active tokens.

## Permissions

Nothing is chosen at first. Deleting is always a separate permission. Workspace permissions always cover the whole workspace, also when you choose only some projects.

| Permission | What it allows |
| --- | --- |
| Workspace: Read | Read the workspace and its projects. |
| Workspace: Edit projects | Create and rename projects. |
| Workspace: Delete projects | Delete projects. |
| RMS: Read | Read requirements, tests, baselines and history. |
| RMS: Edit requirements | Write requirements, actors, use cases, links, diagrams and baselines; submit for review. |
| RMS: Record test runs | Write test cases and record test runs. |
| RMS: Settings | Change RMS settings, products, processes and release configuration. |
| Files: Read | List and download files. |
| Files: Upload and edit | Upload, move and rename files. |
| Files: Delete | Delete files and folders. |
| Nexus: Read | See Edges, sessions and read-only device tools. |
| Nexus: Run sessions | Start and stop sessions and use device tools. |

A token can never add, remove or change members, transfer ownership, delete the workspace, create or revoke tokens, or approve, reject or freeze in RMS.

## Use a token

Workspace calls take the token as it is:

```
curl -s https://api.plotune.net/v1/workspaces/<workspace id> \
  -H "Authorization: Bearer $PLOTUNE_TOKEN"
```

For RMS, Files or Nexus, exchange it first. The answer holds a `token` for one product and project that lasts 15 minutes:

```
curl -s https://api.plotune.net/v1/tokens/exchange \
  -H "Authorization: Bearer $PLOTUNE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"service":"rms","projectId":"<project id>"}'
```

Then call the product with that token, for example RMS:

```
curl -s https://rms.plotune.net/api/command \
  -H "Authorization: Bearer $RMS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"operation":"requirements.list","input":{}}'
```

## Record CI test runs in RMS

- Create a token with  RMS: Read  and  RMS: Record test runs , only for the project that holds your test cases.

- Save it as a CI secret, for example `PLOTUNE_TOKEN`.

- After the tests, exchange it and record each run with `test_executions.create`, passing the test case's current revision from `test_cases.get`.

RMS records the token as the author of each run. People still review and approve.

## Revoke

In  Tokens , choose  Revoke  beside the token. Jobs that use the token stop within moments, including product tokens already exchanged.

## Troubleshooting

| You see | What to do |
| --- | --- |
| 401 | The token is wrong, expired or revoked. Create a new one. |
| token_not_allowed | That route is never open to a token, such as members or token management. |
| permission_missing | The token lacks the permission for that call or project. Create a token that has it. |
| agent_decision | Approving, rejecting and freezing in RMS stay with people. |

Source: https://www.plotune.net/docs/api-tokens
