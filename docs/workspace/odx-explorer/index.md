# ODX Explorer

A tool to read ODX and PDX diagnostic databases: variants and inheritance, search, services with their byte layout and decoding, DIDs, DTCs, jobs, export to Diagnostics, Compare and Checker.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Tools

## What it is for

 

ODX Explorer opens ODX diagnostic databases to read them: the services an ECU offers, the bytes of each request and response, its DIDs, DTCs, data types and jobs. It needs no source and no device: only the files. It is a  tool : a canvas that holds one full-size ODX Explorer panel. It works the same in Bridge Web and in the desktop application.

 

ODX Explorer reads; it does not edit yet.

 

## Opening ODX Explorer

 

- New canvas  (the  +  after the canvas tabs, or `Alt+N`), then  ODX Explorer  under  Tools .
 
- Or in the command palette (`Ctrl+K`):  New tool: ODX Explorer .

 

Either way, a new canvas named  ODX Explorer  opens, with  Open  and the label  ODX 2.2.0 and later .

 

## Opening files

 

Open  (`Ctrl+O`) reads ODX files: `.odx`, `.odx-d`, `.odx-c`, `.odx-cs`, `.odx-e`, `.odx-f`, `.odx-fd`, `.odx-m` and `.odx-v`. One database is often spread over several files, so pick every file of it together. You can also drop the files on the panel. Opening other files replaces what is open.

 

A  PDX  (`.pdx`) opens on its own, not together with loose ODX files. A PDX is a zip of ODX files, an index and attachments; ODX Explorer reads only its ODX files, and reads an attachment only when you download it. Nothing in a PDX is run.

 

Nothing is uploaded: the files are read on your machine and stay there. Nothing is saved either: after a reload, or when you reopen the application, open the files again.

 

### Versions

 

ODX Explorer reads ODX  2.2.0  (ISO 22901-1), the file's `MODEL-VERSION`:

 

| The file says | What happens |
| --- | --- |
| 2.2.0 | It opens. |
| A later version | It opens with the notice Newer than 2.2.0, read as 2.2.0. |
| An older version (2.0.1, 2.1.0) | It opens with the notice Not supported: parts may be missing. |
| No MODEL-VERSION | It opens with a notice. |

 

A notice shows for a few seconds at the bottom of the window; its  Files  opens the list of files.

 

## The explorer at a glance

 

ODX Explorer with somersault.pdx open: the panel bar reads 7 files, 2 ECU variants, ODX 2.2.0, No errors. On the left, the layers and the content of somersault_lazy after inheritance; in the middle, the service session_start with its request and positive response, the bytes 50 01 decoded as a positive response and the response layout; on the right, the service's functional class, semantic and source line.

 

The panel bar shows:

 

- The file name  (or the PDX's name), the number of files and ECU variants, and the ODX version.
 
- No errors , or the number of errors found while reading. Click it to see the files and their problems.
 
- Browse ,  Compare  and  Checker : the three views of the open files.
 
- Open  (`Ctrl+O`),  Export  and  More :  Files… ,  Show long names  and  Close files .

 

Export  saves what the page on screen shows as CSV: the DIDs, the DTCs, the Compare change list or the Checker findings. It is off on a page with nothing to export.

 

More › Files…  lists each file with its ODX category, version, size and notices, then every problem with its file and line.

 

Browse has three columns:  layers and content , the selected  service  (or job, DID and DTC tables, DTC or data type), and the  inspector .

 

## Variants and inheritance

 

Layers  lists the layers of the open files as a tree: protocols, functional groups, base variants and ECU variants, each under its parent. Pick one, usually an ECU variant, to see what it really offers.

 

Under the layers is the selected layer's content  after inheritance : what it defines itself and what it takes from its parents, without what it does not inherit (`NOT-INHERITED-…`) and with its own versions of what it overrides. Each row names the layer it comes from.

 

The content is grouped:

 

- DIDs  and  DTCs , each a page of its own (see below);
 
- Services , by functional class, each with its signature bytes (such as `10 00` or `22 F1 90`);
 
- Jobs ;
 
- Data types  (data objects).

 

In the tree, the arrow keys move and open or close rows, and `Enter` selects.

 

## Search

 

The search box finds layers, services, jobs, parameters, data types and DTCs by name, in the selected layer or in  All layers . You can also paste an  ODX path  or an  ODXLINK ID  to find that element. Results are grouped under  Layers ,  Services ,  Jobs ,  Parameters ,  Data types ,  DTCs  and  ODX elements ; picking one opens it. `Esc` clears the search.

 

Short names  and  Long names  switch the names shown in the tables (also  More › Show long names ).

 

## A service

 

The middle column shows the service's name, its signature bytes, where it comes from and its addressing, then one table with the  Request , the  Positive response , the  Negative response  and any  Global negative response . Each row is a parameter:

 

| Column | What it holds |
| --- | --- |
| Name | The parameter's short name (or long name). |
| Kind | Coded const, Value, Reserved, Matching request, NRC const, and so on. |
| Byte and Bit | Where the parameter starts. |
| Length | Its length in bits. |
| Data object | The data type that converts it; click it to open it. |
| Value | The constant or default, where there is one. |

 

Under the table, the  layout  of the selected message draws one row per byte, bit 7 on the left and bit 0 on the right, with each parameter as a bar.

 

Decode  takes bytes typed in hex, such as `BA 12 03`, and decodes them as a message of this service: the decoded values show in a table above, and the layout follows them. Bytes that do not match the service are named under the field.

 

The inspector shows the selected parameter or service: name, kind, position, coded type, conversion, unit and the source file and line. Its  ODX  tab shows the element as the file has it, every attribute included. The copy button copies what names the element: its ODXLINK or its ODX path, chosen from a menu when it has both.

 

## DIDs and DTCs

 

DIDs  and  DTCs , at the top of the tree, each open a table of the layer's items after inheritance; the table's header stays in view while it scrolls:

 

- DIDs : the identifier, name, length, format, conversion, unit, value texts and the layer it comes from. The DIDs are the layer's ReadDataByIdentifier services; a row opens its service.
 
- DTCs : the code, display code, text, level, environment data and layer. A DTC opens with its snapshot and extended data records.

 

## Jobs

 

A job (single-ECU job) is shown with  Not run , its input, output and negative output parameters and, in the inspector, its code: the code file, syntax, entry point, libraries and revision. A job is a program in the PDX, usually Java, that a diagnostic server runs against the ECU, so ODX Explorer shows what it takes and returns but does not run it.

 

With a PDX open, the inspector offers the job's code file for download, and lists the classes inside a JAR. Nothing is decompiled.

 

## Export to Diagnostics and CSV

 

On the  DIDs  or the  DTCs :

 

- Export to Diagnostics  writes the variant's DIDs and DTCs into the tables of the [Diagnostics](https://www.plotune.net/docs/workspace/diagnostics) panel. A row with the same DID or code is replaced; other rows are kept. The dialog lists what is  Left out  and why, for items the Diagnostics tables have no column for.
 
- Export  in the panel bar saves the table on screen as a CSV file, in the form the Diagnostics panel's Tables dialog imports. Its message counts what was left out;  Show  lists it.

 

## Compare

 

The Compare view: the open somersault files as the old set and a modified copy as the new one, named as New in the bar above with buttons to swap, pick other files and close. The left column lists the layers with their number of changes, somersault_young marked Added. For somersault_base_variant, the change list shows two renamed services and five changed parameters and data types, each with old and new.

 

Compare  compares the open files (the old version) with a second set:  Open files to compare…  and pick every file of the other version together, or a PDX. Each layer is compared after inheritance.

 

The bar above names the second set, as  New  (or  Old  after a swap), with three buttons: swap old and new, compare with other files, and close the comparison.

 

The left column lists the layers with their number of changes, and what to show:  Services ,  DIDs and DTCs  and  Data types . The middle lists the selected layer's changes (Added, Removed, Renamed, Changed) with old and new, shown once where they are the same; select a row to see old and new side by side where they differ ( Unchanged  shows the other properties).  Export  saves every layer's changes as CSV.

 

## Checker

 

The Checker view on a test file with MODEL-VERSION 2.1.0. The rules list on the left with their counts; on the right, 8 findings grouped by rule from ODX-001 to ODX-007, each with severity, text, file and line and the item it is about.

 

The Checker runs these rules on the open files:

 

| Rule | Finds |
| --- | --- |
| ODX-001 Unresolved links | An ODXLINK with no target, or a short-name reference (SNREF) that names nothing, or several items, in the layer it is read in. |
| ODX-002 Duplicate short names | Two items of one kind with the same short name in one layer. |
| ODX-003 Overlapping parameters | Two parameters of a message or structure that share bits. |
| ODX-004 Parameter past its length | A parameter that reaches past its structure's byte size. |
| ODX-005 DID length differs by variant | A DID whose data length differs between layers. |
| ODX-006 Unit missing | A scaling conversion without a unit, or a unit on a value that is text. |
| ODX-007 Model version | A MODEL-VERSION that is older, newer, missing or mixed. |

 

Each finding has its severity, file, line and the item it is about. Select a finding to open its item in Browse; its menu copies the ODX path.  Export  saves every finding as CSV. The rules check ODX itself, not an OEM guideline.

 

## PDX attachments

 

With a PDX open,  More › Files…  also lists its  attachments , with what uses them and their size, each with a download button. Attachments are offered for download, never run.

 

## Narrow windows

 

In a narrower window, the left column becomes two pickers above the middle column: the  variant , and the  item  with the content tree. The search button beside them opens the search. In a very narrow window, the inspector moves under the middle column.

 

## A worked example

 

The research guide [ODX Explorer: open ODX files online, in your browser](https://www.plotune.net/research/articles/odx-explorer-open-odx-files-online) opens a sample PDX, finds a service, decodes a response, exports DIDs and DTCs, compares two versions and runs the Checker.

Source: https://www.plotune.net/docs/workspace/odx-explorer
