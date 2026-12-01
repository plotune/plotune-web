# Requirements management in Jira: what works, and where hardware teams hit the limit

Requirements guides



Requirements guides  7 min read  Published 2026-12-01

Requirements management in Jira works well for a team that needs requirements as tracked work: a requirement becomes a work item of its own type, with its own fields, a workflow from draft to approved, and links to the tests and tasks that implement it. Where hardware teams in regulated work hit the limit is not tracking but evidence: an approval tied to one revision of the text, a frozen baseline, a test pinned to the wording it was written for, and results that say at what level they were reached. Atlassian's own documentation describes the first set; it does not describe the second. This guide maps both, need by need.

 

Everything below about Jira is taken from Atlassian's Jira Cloud documentation, read on 1 December 2026 and linked at the end. Where we say the documentation does not describe something, that is what we found, not a claim that no configuration or app can do it.

 

## What Jira does well for requirements

 

A requirement can be its own kind of item.  Atlassian's administration guide says a Jira administrator can create new work types "to represent different pieces of work for your teams". A team can add a Requirement work type next to stories and bugs, and give it custom fields such as rationale, verification method or source document. Admins create fields that can be used in any space; the field type is chosen once and cannot be changed after the field is created.

 

Links are first-class.  Jira links work items to each other, and administrators can add link types with their own name and their own outward and inward description, for example "verifies" and "is verified by". Users need the Link Work Items permission to create links. This is enough to build forward and backward traceability between a requirement, its tests and the tasks that implement it.

 

A workflow can carry the review.  Atlassian defines a Jira workflow as "a set of statuses and transitions that a work item moves through". Draft, In review and Approved can be statuses, and moving between them needs a transition, so the review becomes a visible step instead of an email.

 

Edits are on record.  The History activity on a work item shows updates "like when someone edits a field, moves the work item through its workflow, and more". If the requirement text changes, the change and its author are on record.

 

Releases group the work.  A version, in Atlassian's words, is "a set of features and fixes released together as a single update to your app". Requirements and tests can carry the version they belong to.

 

The Marketplace fills gaps.  A search for "requirements" on the Atlassian Marketplace, filtered to Jira Cloud, lists many apps that describe themselves as requirements management for Jira.

 

For a software team that wants requirements next to its backlog, that is a lot. The limit appears when the requirement itself becomes evidence that someone else will audit.

 

## What a regulated hardware team needs on top

 

A hardware team that must show which test proves which requirement, at which build level, usually needs these in addition:

 

- Approval of each revision.  Not "the item is in the Approved status", but "revision 3 of this text was reviewed and approved by this person, and revision 4 is a draft". ([How that looks](https://www.plotune.net/rms/#rl-change))
 
- Baselines.  The approved set of requirements, frozen for a release or a design review, that can be compared with today. ([How that looks](https://www.plotune.net/rms/#rl-baseline))
 
- A test pinned to a revision.  The test case records the wording it was written for, so a change to the requirement shows which tests need a second look. ([How that looks](https://www.plotune.net/rms/#rl-change))
 
- Evidence with a level.  A pass on the bench, on a prototype and on a production unit are different statements. The result records which one it is. ([How that looks](https://www.plotune.net/rms/#rl-thread))
 
- Suspect links.  When the requirement text changes, the links from it to tests are flagged until someone confirms them. ([How that looks](https://www.plotune.net/rms/#rl-change))
 
- Exchange with partners.  Requirements that a customer or supplier sends as ReqIF, the OMG format made for exchanging requirements between organizations that cannot share one repository, come in and go back out without retyping. ([How that looks](https://www.plotune.net/rms/#rl-faq))

 

## Need by need: where each one lives

 

The map below sorts ten needs by where Atlassian's documentation places them. Start with the list of needs, then switch to the map.

 

- Requirements as their own items, with their own fields

- Links from a requirement to its tests and to other requirements

- States such as Draft, In review, Approved

- A record of who changed the text and when

- Approval of each revision of the requirement text

- A baseline: the approved set frozen for a release

- A test case pinned to the requirement revision it was written for

- Test evidence with the level it reached (bench, prototype, production)

- Suspect links: tests flagged when the requirement text changes

- Exchange with customers and suppliers in ReqIF

Ten needs of a team that has to show which test proves which requirement. Placement from Atlassian's Jira Cloud documentation, read on 1 December 2026; links in the Sources below.

 

This map is built from documentation, not from your project. [Try the needs on the right with your own requirements](https://www.plotune.net/register/?from=jira-guide).

 

## Reading the map

 

The four needs in Jira itself are the tracking needs, and Jira covers them with documented features. The two needs partly in Jira are where a documented feature looks close: a workflow status can say Approved, and a version can group what ships. What the documentation does not describe is the link to a specific revision of the text, or a frozen copy of the requirement set as it was at release. The four needs outside Jira are the evidence needs. We found no description of them in the Jira Cloud documentation; teams either add a Marketplace app or keep them in another system.

 

| Need | What Atlassian documents | What it covers |
| --- | --- | --- |
| Requirement as its own item | Work types and custom fields | Fully |
| Traceability links | Link types with inward and outward descriptions | Fully |
| Review states | Workflows: statuses and transitions | Fully |
| Record of edits | History activity on each work item | Fully |
| Approval of a revision | Workflow status on the whole item | The state, not the revision |
| Baseline | Versions group work released together | The grouping, not a frozen copy |
| Exchange format | Imports from CSV and JSON files | Not ReqIF, in the pages we read |

 

## Three ways teams make it work

 

Configure Jira and accept the gaps.  A Requirement work type, a "verifies" link type and a review workflow cover traceability for many teams. The gaps above are then handled by convention: a release is frozen by exporting the requirements at the release date, and a changed requirement is caught by reviewers reading the History. This works while the team is small and nobody outside asks for the trace.

 

Add a Marketplace app.  Requirements and test management apps add their own concepts on top of Jira. Before choosing one, check each of the needs in the map against the app's own documentation, and check how its data leaves Jira if you ever move.

 

Keep requirements in a dedicated system and link to Jira.  Requirements, revisions, baselines and evidence live in requirements management software; implementation work stays in Jira. The cost is a second system; the benefit is that each system does what it was built for.

 

## Questions to ask before you decide

 

- Will anyone outside the team (a customer, an auditor) ask which test proves a requirement, and at what level?
 
- Do requirements change after tests have been written for them?
 
- Do you need to show what the requirement set looked like at a past release?
 
- Do customers or suppliers send requirements as ReqIF files?

 

If every answer is no, Jira configured with a requirement work type and a link type is a reasonable home. Each yes is one of the needs in the right-hand part of the map.

 

## In Plotune RMS

 

[Plotune RMS](https://www.plotune.net/rms/) is requirements management software built around the needs on the right of the map. Every requirement revision goes through review and approval, baselines freeze the approved set and compare it with today, each test case is linked to the requirement revision it was written for, results record the level they reached, and a reworded requirement shows the tests written for the old text. Requirements arrive and leave as ReqIF. You can [create a free workspace](https://www.plotune.net/register/?from=jira-guide) and try it on one product.

 

## Sources

 

All Atlassian pages are Jira Cloud documentation, read on 1 December 2026.

 

- Atlassian, [Add, edit, and delete a work type](https://support.atlassian.com/jira-cloud-administration/docs/add-edit-and-delete-an-issue-type/): administrators "can create new work types to represent different pieces of work for your teams".
 
- Atlassian, [Create a new field](https://support.atlassian.com/jira-cloud-administration/docs/create-a-custom-field/): fields usable in any space; the field type cannot be changed after the field is created.
 
- Atlassian, [Configure work item linking](https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-linking/): link types with a name, an outward and an inward description; the Link Work Items permission. The same documentation lists imports from CSV and JSON files.
 
- Atlassian, [Understand workflows](https://support.atlassian.com/jira-cloud-administration/docs/work-with-issue-workflows/): "A Jira workflow is a set of statuses and transitions that a work item moves through."
 
- Atlassian, [What are the different types of activity on a work item?](https://support.atlassian.com/jira-software-cloud/docs/what-are-the-different-types-of-activity-on-an-issue/): the History activity.
 
- Atlassian, [What is a version?](https://support.atlassian.com/jira-software-cloud/docs/what-is-a-version/): "A version is a set of features and fixes released together as a single update to your app."
 
- Atlassian Marketplace, [search for "requirements" in Jira Cloud apps](https://marketplace.atlassian.com/search?hosting=cloud&product=jira&query=requirements).
 
- Object Management Group, [Requirements Interchange Format (ReqIF) 1.2](https://www.omg.org/spec/ReqIF/), 2016: the specification's purpose, exchanging requirements between organizations that cannot share the same repository.

Source: https://www.plotune.net/research/articles/requirements-management-in-jira
