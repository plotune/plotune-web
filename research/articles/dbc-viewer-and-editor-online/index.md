# DBC viewer and editor, online and free: open, read and edit a DBC file in the browser

CAN / ECU Testing



CAN / ECU Testing  7 min read  Published 2026-12-14

A DBC file describes a CAN network: its messages, the signals in each message, where each signal sits in the payload, how to scale it, and which node sends and receives it. It is a text file, but reading one in a text editor means counting bits by hand. This guide opens a DBC in the DBC Editor of [Plotune Bridge Web](https://bridge.plotune.net/), a free DBC viewer and editor that runs in a browser tab, and walks through reading it, editing it and saving it.

 

Nothing is installed and nothing is uploaded: the page reads the file in your browser, and saving writes a new `.dbc` to your downloads.

 

[Open the DBC Editor](https://bridge.plotune.net/?demo=dbc-editor) [Sample DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

 

## Step 1: open the DBC Editor

 

[Open the DBC Editor](https://bridge.plotune.net/?demo=dbc-editor) with the sample DBC already in it.  Open  (`Ctrl+O`) replaces it with a file of yours.

 

To open the editor yourself, go to [bridge.plotune.net](https://bridge.plotune.net/). Press the  +  after the canvas tabs (or `Alt+N`) to make a new canvas. Under  Tools , choose  DBC Editor . The canvas becomes the editor. You can also press `Ctrl+K` and run  New tool: DBC Editor .

 

The New canvas dialog in Bridge Web: a canvas name, six layouts (Blank, Capture, Debug a signal, Transmit and test, Diagnostics, Analysis) and, under a divider labelled Tools, the DBC Editor card.

 

Opened this way, the editor starts with two buttons.  Open  (`Ctrl+O`) reads a `.dbc` file from your computer;  New  starts an empty file. This guide uses the sample DBC from the [CAN log decoding guide](https://www.plotune.net/research/articles/decode-can-log-with-dbc): an invented vehicle with four messages, eleven signals and four nodes, released under CC0.

 

## Step 2: read the file

 

Once the file is open, the bar at the top shows its name, its counts (`4 messages · 11 signals · 4 nodes`) and  No errors . Below are three columns:

 

- Messages  on the left: every message by ID, with its signals under it.  Node  groups the same tree by sending node instead.
 
- The message  in the middle: its name, ID, frame type, DLC, sender and comment, the bit layout, and a table of its signals.
 
- The signal  on the right: every field of the selected signal, its receivers and its value descriptions.

 

The DBC Editor with plotune-demo-drive.dbc open: the message tree on the left with EngineStatus expanded, the EngineStatus message with its bit layout and four signals in the middle, and the EngineSpeed signal on the right: start bit 0, length 16, Intel, unsigned, factor 0.25, unit rpm, receiver VCU, comment Crankshaft speed.

 

The signals table reads the same as the `SG_` lines of the file. `SG_ EngineSpeed : 0|16@1+ (0.25,0) [0|16383.75] "rpm" VCU` is the row EngineSpeed, start 0, length 16, Intel, factor 0.25, offset 0, unit rpm, with VCU as its receiver.

 

## Step 3: find what a message or signal means

 

The search box at the top of the tree searches message names and IDs, signal names, comments and value descriptions at once. Results are grouped under  Messages ,  Signals ,  Comments  and  Values . Type `brake`, then pick a result:

 

The search box with brake typed in: one message (BrakeStatus), two signals (BrakePedal, BrakePressure) and one comment (Brake pedal switch.). BrakePedal is selected: one bit at bit 0, with the values 0 Released and 1 Pressed on the right.

 

Searching for an ID works the same way: `0x2BC` or `2BC` finds `BrakeStatus`. A hit in  Values  opens the signal with that value highlighted, which answers the common question "which signal says `Pressed`?".

 

## Step 4: read the bit layout (Intel and Motorola)

 

The layout has one row per payload byte, numbered from 0, and one column per bit, bit 7 on the left and bit 0 on the right. Each signal is a named bar over the bits it covers, and the dot marks its least significant bit. Small numbers in the free cells are the bit numbers that the DBC uses (byte × 8 + bit).

 

The byte order changes how the start bit is read:

 

| Byte order | In the DBC | Start bit means | The bar |
| --- | --- | --- | --- |
| Intel (little-endian) | @1 | the least significant bit | grows towards higher bytes, LSB in the first byte |
| Motorola (big-endian) | @0 | the most significant bit | grows towards higher bytes, MSB in the first byte |

 

Here is a message with one of each. `WheelAngle` is Motorola, start bit 7, 16 bits: its most significant bit is bit 7 of byte 0 and its dot sits at bit 0 of byte 1. `WheelRate` is Intel, start bit 16, 12 bits: its dot sits at bit 0 of byte 2 and it ends at bit 3 of byte 3.

 

The message SteeringWheel, ID 0x120, sender ECU. The layout shows WheelAngle (Motorola, start 7, 16 bits) over bytes 0 and 1 with its dot at the right end of byte 1, and WheelRate (Intel, start 16, 12 bits) over byte 2 and the low half of byte 3. The signals table lists both.

 

Changing  Byte order  in the signal column keeps the least significant bit where it was and works out the new start bit for you, so the signal stays on the same bits when that is possible.

 

## Step 5: edit a signal

 

There are three places to edit, and they all change the same signal:

 

- The signal column  on the right: name, comment, start bit, length, byte order, type (unsigned, signed, float or double), factor, offset, minimum, maximum and unit. Type a value and press `Enter`, or leave the field.
 
- The signals table : double-click a cell to edit it in place. `Enter` or `F2` on a row edits its name.
 
- The layout : drag a bar to move the signal, drag one of its ends to change its length, or drag across free bits to make a new signal there. With a bar focused, the arrow keys move it by a bit (left and right) or a byte (up and down), `Shift` with left or right changes its length, and `Delete` removes it.

 

Receivers  are picked from the file's nodes.  + Value  adds a value description, such as `3 "D"` for a gear selector. Every change can be undone with `Ctrl+Z` and redone with `Ctrl+Y`.

 

## Step 6: add a message and a signal

 

The  +  next to the search box adds a  Message , a  Signal  (into the selected message) or a  Node . A new message gets the first free ID and its name is ready to type. Then set its  ID  (for example `0x120`),  Frame  (standard or extended),  DLC  (0 to 8 bytes, or up to 64 for CAN FD) and  Sender .

 

+ Signal  above the signals table adds a signal on the first free bits of the message, with its name ready to type. Set its length, byte order and scaling in the signal column, as in step 5. The `SteeringWheel` message above was made this way.

 

## Step 7: fix what the status shows

 

The editor checks the file as you edit: signals that overlap, signals that run past the DLC, IDs used twice, signal names used twice in one message, and names that are not valid in a DBC. The status at the top shows the number of errors instead of  No errors . Click it to go to the next one: it selects the signal and names the problem.

 

The status reads Error 1 of 1: WheelAngle and WheelRate overlap. WheelRate now starts at bit 12, and the layout shows the four shared bits of byte 1 hatched in red, with the line WheelRate overlaps WheelAngle, bits 12 to 15 under the layout.

 

The shared bits are hatched in the layout and named under it. Move one of the signals (here, `WheelRate` down by one byte with the down arrow key) and the status returns to  No errors . The editor does not block a save while there are errors, because a file half way through an edit is still worth keeping.

 

## Step 8: save

 

Save  (`Ctrl+S`) writes the file to your downloads under its name;  More › Save as…  asks for a new name. A dot after the file name shows that there are changes not saved yet.

 

The editor keeps everything it does not edit: value tables, signal groups, environment variables, and any line it does not understand are written back as they were. A file you open and save without changes says the same thing as before.

 

The working copy also stays in the browser: reload the page or come back later and the file is still open, with its unsaved changes.

 

## What the editor does not do yet

 

Environment variables ,  signal groups  and  relation attributes  (`BA_DEF_REL_`) are kept and saved, but not edited.

 

Other formats (ARXML, LDF, SYM) do not open in the editor. DBC files up to 5 MB open, in UTF-8 or Windows-1252.

 

## Use the DBC to decode a log

 

A DBC is most useful next to a recording. The guide [CAN bus decoder in the browser](https://www.plotune.net/research/articles/decode-can-log-with-dbc) opens a CAN log (Vector ASC, BLF or candump) in the same workspace, attaches the DBC to its channel, and shows the decoded messages in the Trace and the signals in the Oscilloscope.

 

## In Bridge Web

 

The DBC Editor is one of the Tools of [Bridge Web](https://bridge.plotune.net/), free and without an account; the Plotune desktop application has the same editor. The [DBC Editor documentation](https://www.plotune.net/docs/workspace/dbc-editor) lists every field, key and check.

 

[Open the DBC Editor](https://bridge.plotune.net/?demo=dbc-editor) [Sample DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

Source: https://www.plotune.net/research/articles/dbc-viewer-and-editor-online
