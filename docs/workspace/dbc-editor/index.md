# DBC Editor

A tool to open, read, edit and save a DBC file: the message tree and search, messages, signals, the bit layout, errors and saving.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Tools

## What it is for

 

The DBC Editor opens a CAN database (`.dbc`) file to read it, change it and save it. It needs no source and no device: only the file. It is a  tool : a canvas that holds one full-size DBC Editor panel.

 

## Opening the DBC Editor

 

The New canvas dialog: a canvas name, six layouts (Blank, Capture, Debug a signal, Transmit and test, Diagnostics, Analysis) and, under a divider labelled Tools, the DBC Editor card.

 

- New canvas  (the  +  after the canvas tabs, or `Alt+N`), then  DBC Editor  under  Tools .
 
- Or in the command palette (`Ctrl+K`):  New tool: DBC Editor .

 

Either way, a new canvas named  DBC Editor  opens, with  New  and  Open :

 

- Open  (`Ctrl+O`) reads a `.dbc` file. Files up to 5 MB open, in UTF-8 or Windows-1252.
 
- New  starts an empty file named `Untitled.dbc`.

 

The editor works on its own copy of the file. A DBC that decodes a source ([Sources, files and decoders](https://www.plotune.net/docs/workspace/sources)) does not change when you edit the file here; add the saved file to the channel again to use the new version.

 

## Drafting a DBC from a CAN log

 

When a CAN log has no DBC,  Draft DBC  works one out from its frames. The button is on the channel's  No decoder  row in the Sources drawer, and in the source's configuration window beside  Add…  and  Use existing . Everything is computed on your computer.

 

The draft opens here as `<log>-draft.dbc` (with the channel in the name when the log has several), not saved yet, and decodes the channel at once, so you can plot its signals. A log of a few minutes takes about a second.

 

A draft of a log without a DBC, open in the DBC Editor and not saved: 4 messages and 11 signals. Message 0x0C8 has Signal_0, Signal_16, Signal_24 and Counter in its layout, and the comment of Signal_0 is Draft, likely.

 

| In the draft | What it is |
| --- | --- |
| Msg_1A0 | A message, named after its ID. |
| Counter | A counter found by its steps. The comment gives its range or its step. |
| Checksum | A sum, XOR or CRC that holds for the recorded frames. The comment names the formula. |
| Signal_16, Bit_13 | A likely signal or single bit, named after its start bit. |
| Unsure_24 | A signal or bit that may be cut in the wrong place. |

 

Every signal's comment starts with  Draft, likely  or  Draft, unsure , and every message's comment is  Draft . The file's comment says that it is not verified. The comments stay in the saved file until you change them.

 

A draft is a starting point, not a finished database:

 

- In drives of cars the method had not seen, about two in three signals had exactly the right bits. Of those marked  likely , about four in five had.
 
- Bits that never change in the log are left out. Record the functions you care about.
 
- Names, factors, offsets and units are not in the frames. Every factor is 1 and every offset 0.
 
- Multiplexed messages are not recognised.
 
- A very long log is read in 48 parts spread over it. A message sent only between them is missing.

 

Correct the draft here and save it. To decode the log with the corrected file, choose  Replace  on the channel's draft and pick the saved file. The guide [Draft a DBC file from a CAN log](https://www.plotune.net/research/articles/draft-dbc-from-can-log) does this with a sample log and compares the draft with the real DBC.

 

## The editor at a glance

 

The DBC Editor with plotune-demo-drive.dbc open: the panel bar with the file name, 4 messages, 11 signals, 4 nodes and No errors; the message tree on the left with EngineStatus expanded; the EngineStatus message with its layout and signals in the middle; the EngineSpeed signal on the right.

 

The panel bar shows:

 

- The file name.  A dot after it means there are unsaved changes.
 
- Counts  of messages, signals and nodes.
 
- No errors , or the number of errors (see Errors below).
 
- Undo  (`Ctrl+Z`),  Open  (`Ctrl+O`),  Save  (`Ctrl+S`) and  More  ( File properties ,  Attribute definitions ,  Save as… ). Redo is `Ctrl+Y` or `Ctrl+Shift+Z`.

 

Below are three columns: the  message tree , the selected  message , and the selected  signal .

 

## The message tree and search

 

ID  lists the messages in ID order (standard frames first, then extended), each with its signals.  Node  lists the nodes, each with the messages it sends; messages with no sender are under `Vector__XXX`, the DBC name for "no node". Select a node to see its page: its name, its comment, the messages it sends and the messages whose signals it receives.

 

In the tree, the arrow keys move and open or close rows, `Enter` selects, and `Delete` removes the selected item. Right-click an item for its menu.

 

The search box with brake typed in. Results are grouped: Messages (BrakeStatus), Signals (BrakePedal, BrakePressure) and Comments (Brake pedal switch.). BrakePedal is selected, with the values 0 Released and 1 Pressed in the signal column.

 

The search box finds text in message names and IDs, signal names, comments and value descriptions. Results are grouped under  Messages ,  Signals ,  Comments  and  Values . Picking a value opens its signal with that value highlighted. `Esc` clears the search.

 

The  +  beside the search box adds a  Message , a  Signal  (into the selected message) or a  Node . Whatever you add is selected, with its name ready to type.

 

## A message

 

| Field | What it holds |
| --- | --- |
| Name | A DBC name: letters, digits and _, not starting with a digit. |
| ID | The identifier, in hex (0x120) or decimal. |
| Frame | Standard (11 bit) or Extended (29 bit). |
| DLC | The payload length in bytes: 0 to 8, or 12 to 64 for CAN FD. |
| Sender | The node that sends the message, from the file's nodes. |
| Comment | The message's comment (CM_ BO_). |

 

Under the fields are the  Layout  and the  Signals  table.

 

Signals  lists the message's signals with Name, Start, Length, Order, Factor, Offset, Unit and the number of Values. Double-click a cell to edit it; `Enter` keeps the change and `Esc` drops it. On a row, `Enter` or `F2` edits the name, the up and down arrows move between rows, and `Delete` removes the signal.  + Signal  adds a signal on the first free bits of the message. A message with multiplexed signals also shows a  Mux  column.

 

## The layout

 

The layout has one row per payload byte and one column per bit, bit 7 on the left and bit 0 on the right. Each signal is a bar over the bits it covers, in its own colour, with a dot at its least significant bit. Free cells show their DBC bit number (byte × 8 + bit).

 

| Byte order | Start bit is | Example |
| --- | --- | --- |
| Intel (@1) | the least significant bit | start 16, length 12: byte 2 and bits 0 to 3 of byte 3 |
| Motorola (@0) | the most significant bit | start 7, length 16: byte 0 (high byte) and byte 1 |

 

With the mouse:

 

- Click  a bar to select its signal.
 
- Drag  across free bits to make a new signal there.
 
- Drag a bar  to move it, or  drag one of its ends  to change its length.

 

With a bar focused (`Tab` reaches the layout):

 

| Key | Action |
| --- | --- |
| ← → | Move the signal by one bit. |
| ↑ ↓ | Move the signal by one byte. |
| Shift+← Shift+→ | Make the signal one bit longer or shorter. |
| Delete | Remove the signal. |
| Esc | Cancel a drag. |

 

Every move or resize is one step for  Undo .

 

## A signal

 

The right column edits the selected signal:

 

| Field | What it holds |
| --- | --- |
| Name and Comment | As for a message. |
| Start bit and Length | Where the signal is (see The layout above). |
| Byte order | Intel or Motorola. Changing it keeps the least significant bit in place where possible. |
| Type | Unsigned, Signed, Float (32 bit) or Double (64 bit). |
| Factor and Offset | Physical value = raw value × factor + offset. |
| Min, Max and Unit | The physical range and unit. |
| + Multiplexing | Makes the signal a switch or a multiplexed signal (see Multiplexed signals below). |
| Receivers | The nodes that receive the signal. Pick them from the file's nodes; × removes one. |
| Values | Value descriptions (VAL_), such as 0 Released. + Value adds one; edit its number or text in place, × removes it. |

 

A text field keeps its change when you press `Enter` or leave it. A value it cannot take (for example a name with a space) is marked and not kept.

 

## Multiplexed signals

 

In a multiplexed message, one signal is the  switch  and its value says which of the other signals are in the frame. Signals for different values can share the same bits.

 

- Select the signal that carries the value and press  + Multiplexing . The first one in a message becomes the  Switch  (`M`).
 
- Select each signal that is present only for some values and press  + Multiplexing . It becomes  Multiplexed .
 
- Enter its  Mux value : one value (`3`), or ranges and lists (`0-3, 8`).

 

Multiplexing  changes the kind afterwards, and  None  takes it off. A signal can be both:  Multiplexed switch  (`m3M`). When a message has more than one switch,  Switch  chooses the one the signal depends on. Ranges, nested switches and several switches are saved as `SG_MUL_VAL_`; a simple switch needs only the `M` and `mNN` markers.

 

The  Layout  shows one multiplexer value at a time, such as  Page = 1 . Choose another in the list beside it, or select a signal to see its value. A signal drawn on bits that are free only for the shown value gets that value.

 

Sources follow the same conditions: a signal has a value only in the frames where its switches match.

 

## Attributes

 

Attributes hold extra facts, such as the cycle time of a message (`GenMsgCycleTime`). A file first defines an attribute, then sets its value where it differs from the default.

 

More › Attribute definitions  lists the file's definitions.  + Attribute  adds one.

 

| Field | What it holds |
| --- | --- |
| Name | A DBC name, used once in the file. |
| Object | What has the attribute: the File, a Node, a Message, a Signal or an Environment variable. It cannot change while values are set. |
| Type | Integer, Hex, Float, Text or Enum. A type that cannot hold the values already set is not offered. |
| Min and Max | The range of a number. 0 and 0 is no range. |
| Values | The choices of an Enum. A choice in use cannot be removed. |
| Default | The value of every object that does not set its own. |

 

Delete  removes a definition and every value set for it.

 

The values are under  Attributes : on a message below its signals, on a signal in the right column, on a node's page, and for the file in  More › File properties . A value in grey is the default.  ×  on a row goes back to the default.

 

## Errors

 

The editor checks the file after every change:

 

- signals that overlap in a message;
 
- signals that run past the message's DLC;
 
- multiplexed signals without a switch;
 
- IDs used by more than one message;
 
- signal names used twice in one message;
 
- names that are not valid DBC names.

 

Multiplexed signals on different multiplexer values may share bits; they are not an overlap.

 

The panel bar reads Error 1 of 1: WheelAngle and WheelRate overlap. In the layout, the four shared bits of byte 1 are hatched in red, and the line under it reads WheelRate overlaps WheelAngle, bits 12 to 15.

 

The panel bar shows the number of errors. Click it to go to the next error: it selects the item and names the problem. In the layout, overlapping bits are hatched and listed under the layout. Errors do not stop a save.

 

## Saving

 

Save  (`Ctrl+S`) writes the file under its name. In Bridge Web the file goes to your downloads; the desktop application asks where to save it.  More › Save as…  saves under a new name.  More › File properties  edits the file's version string, its overall comment and its attributes.

 

Saving keeps what the editor does not edit: value tables, signal groups, environment variables and their attributes, relation attributes (`BA_DEF_REL_`) and any line it does not understand are written back unchanged.

 

The working copy is kept in the workspace: reload the page, or close and reopen the application, and the file is still open with its unsaved changes. Closing the DBC Editor panel forgets it.

 

## Narrow windows

 

The DBC Editor in a narrower window: the message tree is replaced by a picker showing 0x0C8 EngineStatus, 1 of 4, opened here as a popover with the search box and the tree. The panel bar has a Messages and Nodes switch.

 

In a narrower window, the tree becomes a picker above the message. It shows the selected message and its place, such as  1 of 4 ; click it to open the tree, or use its search and  +  buttons.  Messages  and  Nodes  in the panel bar switch the grouping. In a very narrow window, the signal fields move under the message.

 

## A worked example

 

The research guide [DBC viewer and editor, online and free](https://www.plotune.net/research/articles/dbc-viewer-and-editor-online) opens a sample DBC, searches it, adds a message with an Intel and a Motorola signal, and fixes an overlap step by step.

Source: https://www.plotune.net/docs/workspace/dbc-editor
