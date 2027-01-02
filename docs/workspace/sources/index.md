# Sources, files and decoders

Opening log files, the formats the workspace reads, source numbers and colours, DBCs and decoders, log sets and time offsets.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What a source is

 

A source is anything that brings signals into the workspace: an open log file, a log set, a video, a calibration image, a Bridge device, a CAN interface or serial port of the computer, a Nexus Edge device, a network source (MQTT, WebSocket, TCP, UDP or DDS), an extension, or a calculation.

 

Every source has:

 

- a  number , shown as `[1]`, `[2]` and so on;
 
- a  colour , used for its chip everywhere it appears;
 
- a  name , which you can change;
 
- a  time offset , which moves its data on the time axis.

 

A workspace holds up to 64 sources.

 

## Source numbers and colours

 

The number tells you where a signal comes from. Panels, the Variables drawer, the Trace and the calculation editor all show it as a small chip in the source's colour, for example `[2] ev-drive`.

 

- Numbers are never reused within a workspace. Closing `[2]` does not give its number to the next file.
 
- Numbers, colours and offsets are saved with the workspace.
 
- Reopening the same file gives it its old number back, so panels that used its signals find them again. Two files with the same name and size are two sources when their contents differ.
 
- You can change a number on the  General  tab of the source's configuration window. Numbers go up to 999.

 

## Opening files

 

Use one of these:

 

- Add source → Open file…  in the left rail, or `Ctrl+O`.
 
- Drop files anywhere on the page. The Variables drawer opens with their signals; for a CAN log without a DBC, the Sources drawer opens instead.
 
- Open a log or CSV file to analyse…  in the command palette.
 
- In the desktop application,  Add source → Recent .

 

You can open several files at once. Each one becomes its own source. A message says  Opened [1] name  and offers  Configure .

 

Opening a file does not add its signals to any panel. Choose them in the Variables drawer. See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).

 

### Supported formats

 

| Format | Extensions | Notes |
| --- | --- | --- |
| CSV | .csv, .txt | The first column is the time in seconds, then one column per signal. A unit in brackets, as in Vehicle speed [km/h], becomes the signal's unit. The Oscilloscope's own CSV export opens too. |
| Vector ASC | .asc | CAN and CAN FD. Decode with a DBC. |
| Vector BLF | .blf | CAN and CAN FD. Decode with a DBC. |
| candump log | .log | SocketCAN candump -l format. Decode with a DBC. |
| MCAP | .mcap | JSON, ROS 1 and ROS 2 messages. |
| MDF 4 | .mf4, .mdf | Measurement data files. |
| PLTX | .pltx | Plotune recordings. CAN frames open as a CAN log. A file with signals and CAN frames opens as two sources, such as run and run CAN, on the same time line. |
| Video | .mp4, .m4v, .webm, .mov, .mkv | For the Video panel. The browser must be able to play the codec. |

 

A connected extension can add formats of its own: its file types then appear in the file dialog, and the extension reads the file. See [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions).

 

Large logs are not read in one go: they are read in parts as panels need them. The desktop application also opens logs of several gigabytes, which the browser cannot hold.

 

## The Sources drawer

 

The Sources drawer with two files, [1] wltc-drive with 1800 s and 25 signals and [2] demo-drive with 60 s and 6,900 frames, and the right-click menu of demo-drive: Configure and Remove.

 

- Sources  opens the drawer.
 
- A source row:  number, name, and a short summary (length and signal or frame count). A CAN log without a DBC says  No decoder .
 
- Quick actions  appear on the selected row.  More  has the same items as the right-click menu.
 
- Right-click menu:   Configure…  (`Enter`) and  Remove  (`Delete`).
 
- The rail chip  of the same source, in its colour.

 

The right-click menu has more items when they apply:

 

- Show variables , on an expanded row, opens the Variables drawer at this source.
 
- Reopen , on a file that is not open, asks the browser to read the remembered file again.  Locate…  picks the file again.
 
- Connect  or  Disconnect  ( Start  or  Stop  for an extension the desktop application started), on a device or a live source.
 
- Add to  with the Recorder panels of the canvas, on a live CAN source or channel. See [Recorder](https://www.plotune.net/docs/workspace/recorder).
 
- Save as PLTX , on an open CSV, MF4, MCAP or PLTX file, writes a new PLTX file with every signal over the full length and all of the file's notes. The file you opened does not change. Text and other data that PLTX cannot hold is listed under  Not saved  first. So are rows of a large CSV or an MF4 file whose time is far outside the file's, such as 0 from a clock that was not set.
 
- Save as PLTX , on an open BLF, ASC or candump log, writes every CAN and CAN FD data frame with its time, channel, identifier, direction, flags and bytes, and the file's notes. It needs no DBC. PLTX has no place for remote frames, error frames and other log entries:  Not saved  counts them first. The new file opens as a CAN log, with its date and time to better than a microsecond. The CAN source of a PLTX file has the same item, which saves its frames. For the decoded signals, use  Save view as PLTX  in the [Oscilloscope](https://www.plotune.net/docs/workspace/oscilloscope).
 
- Remove from set  and  Close , on a file of a log set.

 

Expand a source to see its channels and decoders. The drawer's header has  Collapse all ,  Add source  and  Collapse .

 

To show a CAN log or device in a [Trace](https://www.plotune.net/docs/workspace/trace), drag its row, or one of its channels, onto the Trace.

 

## The configuration window

 

Select a source and press `Enter`, or choose  Configure… . Changes apply at once;  Done  closes the window.

 

The configuration window of [2] demo-drive on the Channels and decoders tab. CAN1 has the DBC button 1 demo-drive.dbc; below are one Add button for DBC files, the channel's list with demo-drive.dbc and its 4 messages, and the Messages filter All, Only and Except.

 

- Source picker.  Switch to another source without closing the window (`Ctrl+[` and `Ctrl+]`).
 
- Tabs.  `Ctrl+1` to `Ctrl+9` switch tabs.
 
- DBC of each channel.  The button opens a searchable list of the DBCs on this page; picking one adds it to the channel, or removes it when the channel has it. A long name is cut in the middle; hover it for the whole name. Below the table are the selected channel's DBCs in priority order.
 
- Add…  picks DBC files, as many as you like at once; you can also drop them here. Each file gets a number. If you have no DBC, [draft one from the frames](https://www.plotune.net/docs/workspace/dbc-editor).
 
- Messages  filter:  All ,  Only  the chosen messages, or all  Except  the chosen ones.
 
- Done  closes the window.

 

The tabs depend on the kind of source:

 

| Source | Tabs |
| --- | --- |
| CAN log file | General, Channels & decoders, Auto assign, Info |
| CSV, MCAP or MDF file | General, Columns, Info |
| Bridge CAN device, cloud device, CAN interface | General, Channels, Decoders, Diagnostics, XCP, Info |
| Nexus Edge device | General, Channels, Decoders, Info |
| Bridge Serial device, serial port | General, Port, Decoder, Info |
| Bridge I/O device | General, Channels, Info |
| MQTT | General, Topics, Info |
| DDS | General, Topics, Decoders, Info |
| WebSocket | General, Info |
| TCP, UDP | General, Decoder, Info |
| Extension | General, Settings, Info |

 

The  General  tab holds the name, number, colour and time offset. For a file it also has  Replace… , which opens another file in its place. For a device or a live source it also has the connection and  When opened :  Connect  connects the source when the workspace opens, and for devices  Start capture  also starts the capture.

 

## DBCs and decoders

 

A CAN source shows raw frames until a DBC decodes them.

 

- Add a DBC in  Channels & decoders  (files) or  Decoders  (devices).
 
- You can also drop a `.dbc` file anywhere on the page. The Sources drawer opens, and you drop the file on the channel row.
 
- A channel can have several DBCs. They are tried in order and the first one that knows a message decodes it. Drag the rows to change the order.
 
- Decoded signals appear in the Variables drawer, grouped by message.
 
- To read or change the DBC file itself, open it in the [DBC Editor](https://www.plotune.net/docs/workspace/dbc-editor).

 

### Auto assign

 

With many DBC files and no list of which one belongs to which channel, open  Auto assign  in the configuration window of a log or a log set.

 

- Choose  Add…  or drop all your DBC files on the page. Each one is compared with the recording;  Stop  ends this early and keeps what was found.
 
- Every channel without a DBC shows its best file under  Best DBC .  Match  says how well the file fits: the share of the channel's message IDs that the DBC knows, times the share of its signals whose values are inside the DBC's minimum and maximum. Hover it for both counts.
 
- To take another file, click the button and choose from the list; the best matches come first.
 
- Assign  puts the files on the channels. Before that nothing changes, and a channel that already has a DBC keeps it unless you choose another.

 

A file below 50% is not suggested, because it is often the wrong one; it stays in the list. The files are read on your computer and never uploaded.

 

Serial sources use a serial decoder instead. Open  Serial decoders…  from the command palette, or the  Decoder  tab of a serial source. See [Serial decoders](https://www.plotune.net/docs/workspace/serial-decoders).

 

## Log sets

 

A log set opens many log files of one test day together, with one set of decoders.

 

- Choose  Add source → Open log set…  and pick the files.
 
- The set appears in Sources as one group. Each file keeps its own number.
 
- Configure  the set for its tabs:  General  (name, colour, offset of the whole set),  Files ,  Decoders  and  Info .
 
- On  Files ,  Place  sets how the files line up on the time axis:  By start time  (from the start times in the file headers),  From 0 ,  Manual , or  Clock signal .
 
- Under the files, a time line shows where each file sits. Pick a joint between two files to see one signal on both sides of it.

 

### Placing files by a clock signal

 

When the file headers disagree with the time the car recorded, place the files by a clock signal that every file holds.

 

- Choose  Place → Clock signal . Nothing moves yet.
 
- Pick  Signal  for one clock signal (in seconds or milliseconds), or  H:M:S  for separate hour, minute and second signals. Each button opens the list of the signals every file holds; signals whose names look like a clock come first under  Suggested . Then press  Align .
 
- The files then keep the offsets the clock gives. To fine-tune them, switch to  Manual ; another placement ends the clock alignment.
 
- An hour, minute and second clock carries no date. Midnight is counted inside a file and between files in their start-time order.
 
- A file without the clock, or whose clock jumps or never changes, is placed by its header start time and marked  Start . Hover the mark for the reason.
 
- Where the clock moves a file more than one second away from what the header times say, the file shows the difference, for example  Δ +2.3 s .
 
- On  Decoders , set the default decoders per channel. A file can add or replace decoders on its own  Channels & decoders  tab.

 

### A set as one source

 

While the files of a set are open, the set is also one more source with its own number, for example `[23] Log set 1` after files `[1]`–`[22]`. Its signals run across all its files, so one signal shows the whole test day in one line.

 

- Files of one kind join: all MF4, all CAN logs (ASC, BLF) and so on. A set that mixes kinds stays a group of separate files.
 
- Between two files nothing was recorded, so nothing is drawn there. Files less than one second apart count as one continuous recording.
 
- Where two files overlap, the file that starts first holds the time up to its own end.
 
- A signal joins when every file that has it agrees on its name, unit and value names. A name that a file holds more than once joins with all its copies only when every file holds it the same number of times; otherwise only the first copy joins. The set's  Info  tab lists the signals that did not join, and why.
 
- With a cursor in the Oscilloscope, a signal of the set shows which file holds that time, for example `[2]`.
 
- In a calculation, `timer()`, `latch()` and other helpers that keep state start again after the time between two files.
 
- The files stay their own sources, and you can still pick them one by one in Variables.
 
- The set counts as one source towards the 64.
 
- After a reload in the browser, pick the set's files again with  Open…  on its  Files  tab. One pick reopens them all, and the set gets its old number back.

 

## Time offsets

 

Each source has a time offset in seconds, on its  General  tab. Use it to line up a log with a video, or two logs recorded with different clocks. Type the number of seconds, for example `12.5` or `-3`.

 

- A video source has its offset in the Video panel and in its right-click menu ( Time offset , `O`). See [Video](https://www.plotune.net/docs/workspace/video).
 
- In the Oscilloscope, hold `Alt` and drag a source's lane in the overview below the plot to shift it. See [Oscilloscope](https://www.plotune.net/docs/workspace/oscilloscope).
 
- A log set's offset is added to the offset of each of its files.

Source: https://www.plotune.net/docs/workspace/sources
