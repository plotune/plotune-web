# Generator

Lists of CAN frames, DBC messages and serial commands, sent once or periodically.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Generator sends things: raw CAN frames, DBC messages and serial commands. Items are kept in named  lists , saved with the workspace. Each item is sent once, or periodically every N milliseconds.

 

The Generator needs a connected device to send to. See [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices).

 

## The panel

 

- Title row:   Stop all , shown only while any item runs, and  More .
 
- List bar:  the list picker, the number of items, and  +  to add an item.
 
- Rows:  one per item, with a running dot, the kind (raw or DBC), the name, the channel `[n] CANx`, the ID, the data, and  Every  (`Once` or the period, for example `100 ms`). The last column is the action:  ▶ Send  or  ▶ Start , and  ■ Stop  while it runs.
 
- Editor:  shown below the list while an item is selected.

 

## Adding an item

 

Press  +  in the list bar and choose:

 

- Raw frame:  set the channel, the ID (11 or 29 bit), Classic or FD (with BRS), the length (up to 64 bytes for FD) and the data. Type or paste the data as `02 10 03`, `021003` or `0x02,0x10,0x03`.
 
- A DBC message  from the databases of a channel: set each signal as a physical value with its unit. Value tables are lists to choose from.  Auto Counter  and  Auto CRC-8  fill counter and checksum signals for you. A list can also hold  serial commands : text or hex with a line ending, sent to a serial port. The Terminal's  Saved commands  are such items. See [Terminal](https://www.plotune.net/docs/workspace/terminal).

 

In the editor, choose  Once  or  Every  and type the period in ms (1 to 60 000). `↑` and `↓` change it by 1, with `Shift` by 10.

 

Edits are applied when you press `Enter`, press `Tab` or leave the field. An item that is running takes the change at its next send.

 

## Sending

 

- ▶ Send  sends a Once item now.
 
- ▶ Start  starts a periodic item.  ■ Stop  stops it.
 
- More → Start all periodic  starts every periodic item of the list.
 
- Stop all  stops every running item of this Generator.

 

While anything is sending, the top bar shows  ↑ n sending  on every canvas. Its popover lists each running item with  Stop , and  Stop all  (`Ctrl+.`).

 

Safety rules:

 

- Nothing starts by itself. After a reload or a reconnect, every item is stopped.
 
- Closing a Generator stops its items.
 
- A lost link or a bus off stops the items on that device. The row says why it stopped.

 

## Lists

 

More  has  New list ,  Rename list… ,  Duplicate list  and  Delete list . The list picker switches between the lists of the workspace. Two Generators can show different lists.

 

## Row menu and keys

 

Right-click a row for  Send ,  Start  or  Stop ,  Duplicate ,  Copy as hex  and  Delete .

 

| Key | Action |
| --- | --- |
| ↑ ↓ | Select the previous or next item |
| Enter | Send, start or stop the selected item |
| Delete | Remove the selected item |
| Esc | Close the editor |

Source: https://www.plotune.net/docs/workspace/generator
