# Trace

Every CAN frame by time, by identifier or as ISO-TP messages, with filters and decoded names.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Trace lists CAN and CAN FD frames: live from connected devices, or from a log file. It has three views:

 

- Time:  every frame in time order.
 
- By ID:  one row per identifier, with its count, cycle time and last data.
 
- ISO-TP:  reassembled ISO-TP messages, with the UDS service name.

 

With a DBC on the channel, each frame shows its message name, and you can expand it to its signals.

 

A Trace of the log [1] ev-drive in the Time view. Columns Time, Channel, Dir, ID, Name, Len, Flags and Data list frames BMS_Status, INV_Motor and VCU_Vehicle. Callouts mark the source, the view switch, Filter, More and the Name column.

 

- What the Trace shows.  For a log, its source number and name. For live data,  Live , or  Paused  with the time.
 
- View:   Time ,  By ID  and  ISO-TP  (`Alt+1` to `Alt+3`).
 
- Filter  (`Ctrl+F`) opens the filter row.
 
- More  has the display options.
 
- Name  of the message from the DBC.

 

## Showing a Trace

 

- Add a  Trace  panel. It shows every CAN channel of the connected devices.
 
- For a log file, right-click the source in the Sources drawer and choose  Show in Trace . A log gives a static Trace: it has no Follow or Pause.

 

An empty Trace says  No CAN channels  until there is a CAN source.

 

## The views

 

Time.  Columns: Time, Channel (`[n] CANx`), Dir, ID, Name, Len, Flags (FD, BRS, ESI) and Data. Double-click a frame, or press its chevron, to expand it to its decoded signals. Drag a signal from there to an Oscilloscope. Bus state changes, frames lost and error frames appear as event rows in colour.

 

By ID.  One row per source, channel, identifier and direction: Count, Cycle (mean) and the last Data. Bytes that changed within the last second are shown in colour. Expand a row for the rate, the minimum and maximum cycle, the last time and the decoded signals.

 

ISO-TP.  Reassembled messages with time, channel, ID, length, frame count, service name and data. Select a message to see its payload in hex and ASCII beside its frames. Incomplete transfers and negative responses are shown in red.

 

On narrow panels, some columns are hidden. On a phone, the Trace opens in By ID.

 

## Filter

 

The filter row has a search field and one chip per CAN channel, plus  Rx  and  Tx .

 

The search finds:

 

- identifiers: `1A0`, `0x1A0`, ranges `1A0-1AF`, prefixes `18DA*`;
 
- message and signal names;
 
- data bytes anywhere in the frame: `02 1F`.

 

Right-click a channel chip for  Only this  and  All . The filter changes only the view: the capture goes on, and a recording still gets every frame.

 

## Follow and Pause

 

For live data only:

 

- Follow  keeps the newest frame in view. It switches off when you scroll up, select or expand a row. `End` turns it on again.
 
- Pause  (`Space`) freezes the list. The capture goes on.

 

## The More menu

 

| Item | Choices |
| --- | --- |
| Numbers | Hex or Decimal |
| Time | Since capture start, or Δ to the previous frame |
| ISO-TP | Treat any ISO-TP-looking identifier as ISO-TP |
| Copy selected row | Copies the frame as text |

 

## Keys

 

| Key | Action |
| --- | --- |
| Alt+1 / Alt+2 / Alt+3 | Time / By ID / ISO-TP |
| Ctrl+F | Filter |
| Space | Pause (live) |
| End | Follow (live) |

Source: https://www.plotune.net/docs/workspace/trace
