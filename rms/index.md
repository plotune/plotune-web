# Know which test proves each requirement.

- Review and approval for every requirement

- Every requirement traced to its tests

- Works with the AI assistant you already use

- 

- 

-

An illustration with sample data, not a recording.

## Change one sentence. See everything it touches.

Before a change counts, RMS shows what sits below it, the test written for the old wording and the baseline that holds it. Then a person approves it.

Pick a requirement

- 

- 

-

An illustration with sample data, not a recording.

## From the person who uses it to the test that proves it.

Follow one person through what they rely on, down to the test and the level it has reached. The weak spots show themselves.

Follow

- 

- 

-

An illustration with sample data, not a recording.

## Ask in plain words. Approve what it proposes.

Your assistant reads and works in RMS with your access, and every step it takes is recorded with a reason. Microsoft Copilot, ChatGPT and Claude all work with it.

- 

- 

- 

-

Engineer 

Which requirements changed since baseline v1.0 and still have no passing test?

Assistant 

Three, in the pump controller project:

- `PC-042` Stop within 300 ms of a dry-run signal Rev 2 · TC-118 was written for Rev 1

- `PC-053` Report the stop cause within 1 s Added since v1.0 · no test case

- `PC-061` Authenticate the service port Revised · no test case

Assistant 

I can do two things. Shall I go ahead?

- Link  `TC-133` verifies `PC-053` Reason: the test already checks the stop report.

- Create  Test case `TC-150` for `PC-061` Reason: the service port has no test yet.

Engineer 

Go ahead. And I approve `PC-042` Rev 2: the 300 ms limit is agreed with the customer.

History

- Assistant  Linked `TC-133` to `PC-053` “The test already checks the stop report.”

- Assistant  Created `TC-150` for `PC-061` “The service port has no test yet.”

- Engineer  Approved `PC-042` Rev 2 “The 300 ms limit is agreed with the customer.”

An illustration with sample data, not a recording. The assistant works with your account and your role.

## Freeze what you agreed. See what changed since.

A baseline keeps the approved specification for a release. Compare it with today at any time.

3 changed since freeze  · 1 added · 1 removed · 1 revised

- `PC-041`

Inlet pressure below 0.3 bar shall be detected within 100 ms.

 Rev 1

- `PC-042`

The controller shall stop the pump within  500 ms300 ms  of a dry-run signal.

 Revised · Rev 2

- `PC-045`

The brake shall hold the shaft within 250 ms.

 Rev 1

- `PC-049`

The pump shall run a self-test at every start.

 Removed

- `PC-053`

The stop cause shall be reported within 1 s.

 Added

## Built for teams that answer to an auditor.

RMS does not replace your process or its assessment. It supports the way your team works and keeps the records an audit asks for.

Automotive 1 of 5

- “Every change to a safety requirement has to be traced to its tests again before the next sample build.”

- Review and approval, with who decided and why

- Each requirement traced to its tests, gaps listed

- ReqIF exchange with OEMs and suppliers

Teams often work to ISO 26262 and Automotive SPICE.

- “The customer wants proof that every requirement is verified, at the level we agreed, for each delivery.”

- Verification evidence at a target level

- Baselines per delivery, and what changed since

- A full change history

Teams often work to DO-178C and DO-254.

- “A risk control only counts as closed when the test that proves it has passed, and the file must show it.”

- Requirements traced to the tests that prove them

- Gaps listed before the release review

- Review and approval, with who decided and why

Teams often work to IEC 62304, ISO 13485 and ISO 14971.

- “The assessor asks for the trace matrix at every phase, and we rebuild it by hand each time.”

- Traceability that is current, not rebuilt

- Baselines per phase, and what changed since

- ReqIF exchange with the operator and suppliers

Teams often work to EN 50126 and EN 50128.

- “Safety functions change with every site, and nobody can say for sure what a change touches.”

- The impact of a change before it counts

- Verification evidence at a target level

- Review and approval, with who decided and why

Teams often work to IEC 61508.

What an auditor asks 

Show me that this safety requirement was re-tested after it changed.

What you show 

PC-042 Rev 2 with its approval and reason, and TC-118 passing again at its target level, with the evidence.

## Evidence from real tests

Start in the cloud. Add the bench when you need it: RMS sits in the same workspace, project by project.

- Stream

Results from your scripts and test tools, kept as events you can link as evidence.

[See Stream](https://www.plotune.net/stream)

- Nexus

Your AI assistant runs the test on the hardware on your bench and reports the result.

[See Nexus](https://www.plotune.net/nexus)

- Bridge

Wireless interfaces that bring the bench to the browser and to Nexus.

[See Bridge](https://www.plotune.net/bridge)

## The evidence comes from a real bench.

A requirement is only as good as the test behind it. Nexus Edge runs that test on your own hardware.

[See Nexus Edge](https://www.plotune.net/nexus/edge/)

## How to start

- Create a workspace Free, with no credit card.

- Add a project and switch RMS on One project per product or program.

- Write or import requirements In the browser, from a ReqIF file, or with your AI assistant.

## Questions about RMS

Yes. Creating a workspace is free and needs no credit card, and RMS is included. A free workspace includes 300 credits that renew every month and all the core features. Paid plans add credits for teams; no plan charges per person.

[See cloud pricing](https://www.plotune.net/pricing)

Yes, as a ReqIF file, the exchange format most requirements systems export, among them IBM DOORS, Jama Connect, Polarion and Codebeamer. RMS previews the file, recognises the common attribute names on its own, and imports the requirements as Drafts for your team to review. It also exports ReqIF for partners and suppliers.

What your account and your role allow, in the projects you have access to. You choose read-only or full access, and you can revoke it at any time. Every change an assistant makes is recorded with its reason, and admins can stop agents from approving.

What you put into a workspace stays yours. On Free, Go and Plus, the database of a project is kept in an EU or a US region, chosen by where the project is created. On Enterprise, data location and deployment, including running Plotune in your own environment, are agreed with you. Inside the workspace, access follows roles: admins manage projects and people, members work in the projects, viewers only read.

[Read the privacy policy](https://www.plotune.net/privacy)

Yes. Invite people to the workspace with a role, as many as you need. RMS checks the revision on every change, so one person's edit never silently overwrites another's.

## Start with a workspace.

Create one, add a project and switch RMS on for it.

[Create a workspace](https://www.plotune.net/register)[Read the docs](https://www.plotune.net/docs)[Talk to us](https://www.plotune.net/contact?entry_source=direct)

Free to start. No credit card needed.

## Is RMS free to use?

Yes. Creating a workspace is free and needs no credit card, and RMS is included. A free workspace includes 300 credits that renew every month and all the core features. Paid plans add credits for teams; no plan charges per person.

## Can I bring requirements from another system?

Yes, as a ReqIF file, the exchange format most requirements systems export, among them IBM DOORS, Jama Connect, Polarion and Codebeamer. RMS previews the file, recognises the common attribute names on its own, and imports the requirements as Drafts for your team to review. It also exports ReqIF for partners and suppliers.

## What can my AI assistant see and do?

What your account and your role allow, in the projects you have access to. You choose read-only or full access, and you can revoke it at any time. Every change an assistant makes is recorded with its reason, and admins can stop agents from approving.

## Where is my data, and who can see it?

What you put into a workspace stays yours. On Free, Go and Plus, the database of a project is kept in an EU or a US region, chosen by where the project is created. On Enterprise, data location and deployment, including running Plotune in your own environment, are agreed with you. Inside the workspace, access follows roles: admins manage projects and people, members work in the projects, viewers only read.

## Can several people work on the same requirements?

Yes. Invite people to the workspace with a role, as many as you need. RMS checks the revision on every change, so one person's edit never silently overwrites another's.

Source: https://www.plotune.net/rms
