# ODX Explorer: open ODX files online, in your browser

CAN / ECU Testing



CAN / ECU Testing  7 min read  Published 2026-12-16

ODX (ASAM MCD-2 D, ISO 22901-1) is the XML format that describes how to talk to an ECU in diagnostics: its services, the bytes of every request and response, how to scale each value, its DIDs and DTCs, and how variants inherit from each other. It usually comes as a set of files, or packed in a PDX. Reading it in a text editor means following links across files by hand.

 

This guide opens ODX files in ODX Explorer, one of the Tools of [Plotune Bridge Web](https://bridge.plotune.net/). It runs in a browser tab, is free and needs no account. Nothing is installed and nothing is uploaded: the page reads the files on your computer, and they stay there.

 

[Open ODX Explorer](https://bridge.plotune.net/?demo=odx-explorer) [Sample PDX](https://www.plotune.net/research/somersault.pdx)

 

The sample is `somersault.pdx` from [odxtools](https://github.com/mercedes-benz/odxtools), an invented ECU that does somersaults, released under the [MIT License](https://www.plotune.net/research/somersault-LICENSE.txt) (copyright MBition GmbH).

 

## What it supports, and what it does not

 

| Supported | Not supported |
| --- | --- |
| ODX 2.2.0 files (.odx, .odx-d, .odx-c, .odx-cs, .odx-e, .odx-f, .odx-fd, .odx-m, .odx-v), several at once, or one PDX | Editing: ODX Explorer reads, it does not change files yet |
| Variants after inheritance, services, request and response layouts, decoding bytes, DIDs, DTCs, data types | Running jobs: they are shown, with their code file, but never run |
| Export of DIDs and DTCs to the Diagnostics panel or CSV, Compare, Checker | Older ODX (2.0.1, 2.1.0): it opens with a notice that parts may be missing |

 

A later version than 2.2.0 opens with a notice that it is read as 2.2.0.

 

## Step 1: open the files

 

[Open ODX Explorer](https://bridge.plotune.net/?demo=odx-explorer) with the sample PDX already in it. To open it yourself, go to [bridge.plotune.net](https://bridge.plotune.net/). Press the  +  after the canvas tabs (or `Alt+N`) and choose  ODX Explorer  under  Tools , or press `Ctrl+K` and run  New tool: ODX Explorer .

 

For your own files, press  Open  (`Ctrl+O`) and pick them. A database is often split over several files (a diagnostic layer container, communication parameter specs, a multiple-ECU job spec): pick them all together, or drop them on the panel. A PDX opens on its own; ODX Explorer reads only its ODX files, and nothing in it is run.

 

The bar at the top then shows the file name, the counts (`7 files · 2 ECU variants · ODX 2.2.0`) and  No errors , or the number of problems found while reading.  More › Files…  lists each file with its category and ODX version, and every problem with its file and line.

 

## Step 2: pick a variant and read a service

 

The left column lists the  layers : the protocol, the base variant, and the ECU variants under it. Pick an ECU variant. Under the layers is what it offers  after inheritance : services by functional class, jobs, DIDs, DTCs and data types, each row saying which layer it comes from.

 

Pick a service. The middle column shows its request, positive response and negative responses as one table, a parameter per row: kind, byte, bit, length, data object and value. Under it, the layout draws the message byte by byte.

 

ODX Explorer with somersault.pdx open and the ECU variant somersault_lazy selected. The service session_start, 10 00, inherited from somersault_base_variant, shows its request (sid, id, bribe) and positive response (sid, can_do_backward_flips). The bytes 50 01 typed in Decode are decoded as a positive response, can_do_backward_flips true, with the response layout below.

 

To read a real response, type its bytes in  Decode , in hex: here `50 01` decodes as the positive response of `session_start`, with `can_do_backward_flips` true. The right column shows the selected item's details and, in its  ODX  tab, the element exactly as the file has it. The copy button copies what names it: its ODX path or its ODXLINK.

 

## Step 3: search

 

The search box at the top finds layers, services, jobs, parameters, data types and DTCs by name, in this layer or in all layers. Paste an ODX path or an ODXLINK ID from an error message or a colleague's mail and it finds that element.  Long names  switches the tables to the long names the file gives.

 

## Step 4: jobs

 

A job is a diagnostic procedure that one request and response cannot describe, such as security access, flashing or coding. The ODX describes only what it takes and returns; the logic is a program in the PDX, usually Java, that a diagnostic server runs. ODX Explorer shows the job's parameters and its code (code file, syntax, entry point, libraries) and offers the code file for download, but does not run it.

 

The job compulsory_program marked Not run, with what it takes and what it returns. On the right, its code: code file jobs.py, syntax PYTHON3, entry point compulsory_program, revision 1.23.4, and a button to download jobs.py.

 

For a JAR, it lists the classes inside; nothing is decompiled. Other attachments of the PDX are listed in  More › Files… , each with a download button.

 

## Step 5: DIDs and DTCs, into Diagnostics

 

DIDs  or  DTCs  in the tree opens both tables of the variant, after inheritance: each DID with its length, format, conversion, unit and texts, and each DTC with its display code, text and environment data.

 

The DIDs of the ECU variant diag_ecu, after inheritance, with Export to Diagnostics above. Ten DIDs such as 0xF190 read_vin (17 bytes, Unicode) and 0xF405 read_coolant (1 byte, linear, degrees Celsius); the tree lists DIDs (10) and DTCs (7) above the services.

 

Export to Diagnostics  writes them into the tables of the workspace's [Diagnostics](https://www.plotune.net/docs/workspace/diagnostics) panel (name, length, format, unit and texts), so you do not type them in.  Export  in the panel bar saves the DIDs or the DTCs on screen as a CSV file instead. Both tell you what the tables cannot hold, and why.

 

## Step 6: compare two versions

 

Compare  in the panel bar takes a second set of files, or a PDX: the version you have open is the old one. Each layer is compared after inheritance, so a service changed in a base variant shows in every ECU variant that inherits it.

 

Compare between the somersault files and a modified version, named as New above with buttons to swap, pick other files and close. The layers list counts the changes per layer and marks somersault_young as Added. For somersault_base_variant, two services are renamed (session_start to start_session) and parameters changed, such as tester_present status from 8 to 16 bits.

 

Select a row to see old and new side by side.  Export  saves every layer's changes as CSV for the release notes or the handover.

 

## Step 7: check the files

 

Checker  runs seven rules on the open files, ODX-001 to ODX-007: unresolved links, duplicate short names, overlapping parameters, a parameter past its length, a DID whose length differs between variants, a missing unit, and the ODX version.

 

The Checker on a test file with ODX 2.1.0. Eight findings grouped by rule from ODX-001 to ODX-007, each with severity, text, file and line, such as DID 0xF101 is 2 bytes in chk_a and 1 byte in chk_base.

 

Each finding has its file and line. Select it to open the item in Browse;  Export  saves the list as CSV. The rules check ODX itself, not any OEM's guideline.

 

## Your files stay on your computer

 

ODX Explorer reads the files in the browser tab. Nothing is uploaded, and nothing is kept: after a reload, open the files again. The Plotune desktop application has the same ODX Explorer.

 

## In Bridge Web

 

ODX Explorer is one of the Tools of [Bridge Web](https://bridge.plotune.net/), free and without an account, next to the [DBC Editor](https://www.plotune.net/research/articles/dbc-viewer-and-editor-online). The [ODX Explorer documentation](https://www.plotune.net/docs/workspace/odx-explorer) describes every view, column and rule.

 

[Open ODX Explorer](https://bridge.plotune.net/?demo=odx-explorer) [Sample PDX](https://www.plotune.net/research/somersault.pdx)

Source: https://www.plotune.net/research/articles/odx-explorer-open-odx-files-online
