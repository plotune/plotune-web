# How to import a ReqIF file (.reqif or .reqifz) and check that nothing was lost

Requirements guides



Requirements guides  7 min read  Published 2026-12-27

A ReqIF file carries requirements from one tool to another: the objects, their attributes, their order and their links. The import itself takes a few clicks. The questions come before and after it. Which attribute holds the requirement text? What happens to chapter titles? Did all links arrive?

 

This guide imports a small file into [Plotune RMS](https://www.plotune.net/rms/) and answers those questions on the way. If you are planning a whole migration, read [Moving requirements out of DOORS](https://www.plotune.net/research/articles/moving-requirements-out-of-doors) first: it covers what to export, what stays behind and how to run a pilot.

 

[Create a free workspace](https://www.plotune.net/register/?from=reqif-guide) [Sample file (.reqif)](https://www.plotune.net/research/coolant-pump-sample.reqif)

 

## .reqif and .reqifz

 

- `.reqif`  is one XML file with the requirements.
 
- `.reqifz`  is a ZIP archive with the ReqIF file and the files it refers to, such as pictures.

 

If your requirements contain pictures or attached files, ask for a `.reqifz`. A `.reqif` alone only names them.

 

## The sample file

 

The sample describes a coolant pump: 9 requirements under 4 headings, with 4 links between them. Its attributes have the names that DOORS users know: Object Text, Object Heading and Object Identifier, plus Owner and Rationale. It is made up for this guide and written by hand, not exported from DOORS, and released under CC0 1.0.

 

## Step 1: choose the file and the product

 

In RMS, open  More ,  Settings , then  Data exchange (ReqIF) . Or press `Ctrl+K` and choose  Import ReqIF . New requirements need a product to belong to, so create one first if the project is empty. You need the role Member, Admin or Owner; a Viewer can only look at the preview.

 

Choose the file. RMS reads it in your browser and shows what it found:

 

Import ReqIF with coolant-pump.reqif chosen: Product for new requirements is Coolant pump, Requirement text is Object Text, Links refines become Related to, and Allow requirements without acceptance criteria is ticked.

 

| Choice | What to check |
| --- | --- |
| Product for new requirements | Where new requirements go. They get the next free IDs of that product. |
| Requirement text | The attribute that holds the requirement. RMS picks a known name, such as Object Text or ReqIF.Text, or else the attribute with the most text. Correct it if it is wrong. |
| Links “…” | One choice for each link type in the file. A type that RMS does not have becomes Related to, and the link keeps its original name in a note. |
| Allow requirements without acceptance criteria | Ticked when the file has none. Each such requirement gets a placeholder, to be replaced before approval. |

 

## Step 2: read the preview

 

Choose  Preview . Nothing is written yet. Every object and link gets a status:

 

The import preview of the sample: 13 new, 4 heading, nothing changed, in conflict, removed, skipped or invalid. A warning says that Owner is kept as extension data. The table lists headings such as Pump operation and new requirements.

 

| Status | Meaning |
| --- | --- |
| New | Will be created. Requirements start as drafts. |
| Heading | A chapter title. It is not a requirement; it is kept as the section of the requirements below it. |
| Changed, Unchanged | Already in RMS from an earlier import, with or without a difference. |
| Conflict | Changed in the file and in RMS. You choose which version stays. |
| Removed | Imported earlier, but no longer in the file. RMS keeps it. |
| Skipped | Not imported. The import record keeps it with its values. |
| Invalid | Cannot be imported as it is, and stops the import until it is solved. |

 

The sample shows  13 new : 9 requirements and 4 links. The warning about  Owner  is good news: RMS has no field of that name, so the value is kept with each requirement instead of being dropped.

 

Look for these three before you go on:

 

- Headings that should be requirements , or the other way round. Then the wrong text attribute is chosen.
 
- Skipped links.  Often the other end of the link is in a module that was not exported.
 
- Warnings about files.  A picture that is named in the text but missing from the archive is listed here.

 

## Step 3: apply and compare

 

Write a reason, such as “Pilot module: coolant pump”, and choose  Apply import . RMS then reads everything back and compares it with the file:

 

Compared with the file: Requirements 9 in file and 9 in RMS, Headings 4 and 4, Links 4 and 4, Attribute values 37 and 37.

 

If the second number is lower, something did not arrive, and the preview's list and warnings say what. Keep a picture of this table with the pilot: it is the first thing a reviewer will ask for.

 

The requirements are now in RMS as drafts, in the order of the file:

 

The Requirements page after the import: PMP-001 to PMP-009, each with its text, No test case and the state Draft.

 

Open one to see where it came from. Under  Imported  are its section, its original ID (`CP-2`) and the attributes that RMS has no field for.

 

## Importing the same file again

 

Each object in a ReqIF file has an identifier that stays the same in later exports. RMS keeps it. So the same file changes nothing the second time, and a newer export of the same module updates the requirements instead of creating them twice. This also helps when an import stops halfway, for example because the connection was lost: what was written stays, and importing the file again adds only the rest.

 

## Limits

 

- Daily limit.  In the Plotune cloud, a workspace can import 1,000 requirements and links a day, over all its projects. New and changed ones count, unchanged ones do not. The day ends at 00:00 UTC. A larger file is imported up to the limit, and the page shows how many changes are left. Apply the same file again the next day until nothing is left.
 
- Size.  A project holds up to 5,000 requirements. A file can be up to 256 MB.
 
- Formatting.  The text is shown as plain text. Bold, tables and lists lose their look; check requirements that depend on a table.
 
- What never comes from a file.  Approvals, test results and baselines are not taken over. Test cases in a file are not imported either.
 
- Not tested with every tool.  We tested the import with public ReqIF files from many sources, but not with a fresh export from a current DOORS installation. Start with one module and compare the counts.

 

Baselines and change history are not part of ReqIF at all. [What to do with them](https://www.plotune.net/research/articles/moving-requirements-out-of-doors#what-to-do-with-history-and-baselines) is a decision to take before the move.

 

## In Plotune RMS

 

[Plotune RMS](https://www.plotune.net/rms/) keeps requirements, their test cases and the results in one place, with reviewed revisions and frozen baselines. You can [create a free workspace](https://www.plotune.net/register/?from=reqif-guide) and import the sample or a module of your own. Every page of the workspace is described in the [workspace guide](https://www.plotune.net/docs/console#rms-import).

 

## Sources

 

- Object Management Group, [Requirements Interchange Format (ReqIF) 1.2](https://www.omg.org/spec/ReqIF/1.2/PDF), formal/2016-07-01, 2016: identifiers, attributes, hierarchy and relations.
 
- IBM, [Importing and exporting ReqIF files](https://ibm.com/support/knowledgecenter/SSYMRC_7.0.2/com.ibm.rational.rrm.help.doc/topics/t_reqif_intro.html), DOORS Next 7.0.2 documentation: `.reqif` and `.reqifz` files.

Source: https://www.plotune.net/research/articles/import-reqif-file
