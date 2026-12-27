# Moving requirements out of DOORS: what to keep, what to leave behind

Requirements guides



Requirements guides  7 min read  Published 2026-12-01

Moving requirements out of DOORS is mostly a question of what you keep. The objects, their attributes and the links between them can travel to another system through ReqIF, the exchange format DOORS supports. The baselines and the change history of each module do not travel as such; you decide how long they must stay readable and keep them on purpose. The safe way through is a pilot: export one module, import it, and reconcile counts, links and a sample of objects before you move the rest. This guide walks through each step, and shows what survives the export, item by item.

 

## What a DOORS module holds

 

IBM's documentation describes the parts that matter for a migration:

 

- Objects.  Each row in a module is an object, and objects can be arranged in a hierarchy in formal modules. The hierarchy is usually the chapter structure of the specification.
 
- Attributes.  An attribute has a type, a definition and a value. The definition says whether it belongs to the module, to objects, or to both. Most of a team's own process lives here: status, owner, verification method, safety class.
 
- Links.  Links are stored in link modules, subdivided into linksets, each holding the links from one module to another. External links are not stored in link modules.
 
- Baselines.  A baseline is a read-only version of a module that captures it at one moment. It includes the module's history up to that point.
 
- History.  DOORS records changes to the data; IBM's getting-started guide gives the example that editing an attribute records both the old and the new value, and that you can look at the history of a module, an object or the sessions of a module.
 
- Suspect links.  Linked objects are marked as having suspect links when the object they link to has changed.

 

Before you plan, count these per module: objects, attributes in use, linksets and the modules they reach, baselines that someone may need to open again.

 

## How ReqIF carries it

 

DOORS supports two interchange formats, RIF and ReqIF, and IBM documents ReqIF support from DOORS 9.4 onward, for ReqIF versions 1.0, 1.1 and 1.2. In DOORS you export a ReqIF definition, made of one or more formal modules, as an XML file that IBM calls a ReqIF package. The export needs permission to partition data and modify access to the project, the modules must not be open, and the public views you can access are included.

 

ReqIF itself, the Requirements Interchange Format published by the Object Management Group (version 1.2 in 2016), lists the features it handles: a hierarchical structure of requirements, formatted text as a subset of XHTML, references to binary files, unique identifiers, attributes with separate definitions and values, relations between requirements with a freely definable meaning, groups of relations, and marking information as not editable. Each element also carries the date and time of its last change.

 

Baselines and change history are not on that list. The specification is also candid that information can be lost when tools with different capabilities exchange a file, and that partners should agree on tools and capabilities before they exchange.

 

## What survives the export

 

Step through the items a module holds. Each one shows whether ReqIF carries it, what to watch, and what to check after import.

 

DOORS module

- 

- 

- 

- 

- 

- 

-

ReqIF package

Objects and their hierarchy: Carried

Each row of a DOORS module is an object, and objects nest in a hierarchy. ReqIF has a specification that "contains a hierarchical structure of requirements", so the tree travels.

Check after import. Count objects per module, and compare the outline (heading numbers) of the first and last chapters.

1 of 7

What survives a DOORS export to ReqIF. Verdicts from the OMG ReqIF 1.2 specification and IBM's DOORS documentation; how your own tools handle each item is what the pilot finds out.

 

This is a picture with sample verdicts. [Run the import yourself in a free workspace](https://www.plotune.net/register/?from=doors-guide) with [a small ReqIF file to try the import with](https://www.plotune.net/research/gd-1-sample-requirements.reqif).

 

## A step by step plan

 

- Inventory.  List every module, its object count, the attributes in use with their types and enumeration values, the linksets and where they point, and the baselines in use. This list is the yardstick for the whole migration.
 
- Decide what you keep.  Not every attribute is still used, and not every module is still live. Agree which modules move, which attributes map to which fields in the target, and which modules are archived instead.
 
- Pick a pilot module.  Choose one that is small enough to check by hand but has the hard parts: tables, symbols, embedded pictures, enumerations and links to at least one other module. Include the linked module in the same export so the links can arrive.
 
- Export and import.  Create a ReqIF definition with the pilot modules, export the package, and import it into the target with a preview, so that type mapping happens before anything is written.
 
- Reconcile.  Compare counts, check link integrity, and spot-check objects, as described below. Fix the mapping and repeat until the numbers match or every difference is explained.
 
- Plan the rest in waves.  Group the remaining modules so that each wave carries both ends of its links. Freeze editing in DOORS for a module once its wave starts.
 
- Cut over, and keep DOORS readable.  After the last wave, set the old database to read-only for the period you decided, so that history and baselines can still be opened.

 

## How to check nothing was lost

 

Counts.  Objects per module, non-empty values per attribute, and links per linkset must match. A count that does not match is either a mapping error or a known, explained gap, never a rounding issue.

 

Link integrity.  In ReqIF a relation joins a source and a target requirement, so a link whose other end was not exported cannot arrive. List those links before the export; after import, every remaining link should resolve on both ends.

 

Spot checks.  Open a sample of objects side by side, weighted toward the difficult ones: tables, lists, symbols, embedded files. IBM notes that symbol characters that cannot be exported in ReqIF format are reported with the object, module and attribute that hold them.

 

Identifiers.  Keep the DOORS identifier of each object as an attribute in the target. It is how people will search for requirements by the number they know, and how a second import can update records instead of duplicating them.

 

The table below shows the shape of a reconciliation for one pilot module. It is sample data, invented for this guide.

 

| Count | In DOORS | After import | Result |
| --- | --- | --- | --- |
| Objects | 412 | 412 | Match |
| Attribute values (non-empty) | 3,104 | 3,104 | Match |
| Links inside the module set | 371 | 371 | Match |
| Links to modules not exported | 17 | 0 | Expected: the other end was not in the package |
| Embedded files | 23 | 21 | Two files to open and fix by hand |

Sample data: the reconciliation of one invented pilot module. Bar lengths use a square-root scale so small counts stay visible.

 

## What to do with history and baselines

 

History and baselines are the part teams worry about most, and the part ReqIF does not carry. Decide per module, with whoever will ask for them later:

 

- Which baselines must stay readable.  Usually the ones tied to a release, a design review or a delivery to a customer. Export each of these as it was, or keep the database where they can be opened. In the new system, baselines start again from the first one you freeze ([how that looks](https://www.plotune.net/rms/#rl-baseline)).
 
- How long the history must be kept.  Your quality process or contract may set a period. The cheapest way to keep it is to keep the old database read-only for that period, rather than convert it.
 
- What starts fresh.  The current text of each requirement becomes revision one in the new system, with the DOORS identifier and a note that its earlier history is in the archive. From then on every change is reviewed and recorded again ([how that looks](https://www.plotune.net/rms/#rl-change)).

 

This is a decision to write down, not a technical limit to work around. Teams that skip it end up keeping a full DOORS installation alive because nobody can say which baseline someone might still need.

 

## In Plotune RMS

 

[Plotune RMS](https://www.plotune.net/rms/) imports ReqIF 1.2 files. You choose the file and the product, preview every object and relation, give a reason and apply; requirements arrive as drafts for your team to review, with their chapter, links, pictures and other attributes. After the import RMS compares its counts with the file. A requirement without acceptance criteria gets a placeholder, so it is marked for definition before approval; if only some lack them, you tick the option that allows it. It keeps each partner identifier, so importing the same file again changes nothing and an updated file updates the records it already has. A workspace can import 1,000 new or changed requirements and links a day, so plan larger modules over several days. [How to import a ReqIF file](https://www.plotune.net/research/articles/import-reqif-file) shows each step. From there every revision is reviewed and approved, and baselines start with the first one you freeze. You can [create a free workspace](https://www.plotune.net/register/?from=doors-guide) and import a pilot module, or start with [the small sample file](https://www.plotune.net/research/gd-1-sample-requirements.reqif).

 

## Sources

 

- IBM, [Exchanging requirements with other databases](https://www.ibm.com/docs/SSYQBZ_9.7.2/com.ibm.doors.administering.doc/topics/c_aboutRIF.html), DOORS 9.7.2 documentation: RIF and ReqIF support, ReqIF versions from DOORS 9.4, ReqIF definitions and packages.
 
- IBM, [Exporting ReqIF packages](https://www.ibm.com/docs/SSYQBZ_9.7.0/com.ibm.doors.administering.doc/topics/t_exportingaRIFpackage.html), DOORS 9.7.0 documentation: permissions, closed modules, public views, symbol characters.
 
- IBM, [Objects in DOORS](https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.2?topic=modules-objects-in-engineering-requirements-management-doors) and [Attributes](https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.2?topic=modules-attributes), DOORS 9.7.2 documentation.
 
- IBM, [Creating link modules](https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.2?topic=pairings-creating-link-modules), DOORS 9.7.2 documentation: link modules, linksets, external links.
 
- IBM, [Baselines](https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.1?topic=requirements-baselines), DOORS 9.7.1 documentation.
 
- IBM, [Tracking changes to DOORS data](https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.2?topic=requirements-tracking-changes-engineering-management-doors-data), DOORS 9.7.2 documentation: history, suspect links.
 
- IBM, [Getting Started with Rational DOORS](https://public.dhe.ibm.com/software/rationalsdp/documentation/product_doc/DOORS/version_9-2/doors_getting_started.pdf), version 9.2: history records old and new values.
 
- Object Management Group, [Requirements Interchange Format (ReqIF) 1.2](https://www.omg.org/spec/ReqIF/1.2/PDF), formal/2016-07-01, 2016: clause 7 (features and tool capabilities), 10.4 (relations), 10.6.3 (XHTML content), lastChange.

Source: https://www.plotune.net/research/articles/moving-requirements-out-of-doors
