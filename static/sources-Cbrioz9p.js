import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What a source is`}),`
`,(0,n.jsx)(r.p,{children:`A source is anything that brings signals into the workspace: an open log file, a log set, a video, a calibration image, a Bridge device, a CAN interface or serial port of the computer, a Nexus Edge device, a network source (MQTT, WebSocket, TCP, UDP or DDS), an extension, or a calculation.`}),`
`,(0,n.jsx)(r.p,{children:`Every source has:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`number`}),`, shown as `,(0,n.jsx)(r.code,{children:`[1]`}),`, `,(0,n.jsx)(r.code,{children:`[2]`}),` and so on;`]}),`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`colour`}),`, used for its chip everywhere it appears;`]}),`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`name`}),`, which you can change;`]}),`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`time offset`}),`, which moves its data on the time axis.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A workspace holds up to 64 sources.`}),`
`,(0,n.jsx)(r.h2,{children:`Source numbers and colours`}),`
`,(0,n.jsxs)(r.p,{children:[`The number tells you where a signal comes from. Panels, the Variables drawer, the Trace and the calculation editor all show it as a small chip in the source's colour, for example `,(0,n.jsx)(r.code,{children:`[2] ev-drive`}),`.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Numbers are never reused within a workspace. Closing `,(0,n.jsx)(r.code,{children:`[2]`}),` does not give its number to the next file.`]}),`
`,(0,n.jsx)(r.li,{children:`Numbers, colours and offsets are saved with the workspace.`}),`
`,(0,n.jsx)(r.li,{children:`Reopening the same file gives it its old number back, so panels that used its signals find them again. Two files with the same name and size are two sources when their contents differ.`}),`
`,(0,n.jsxs)(r.li,{children:[`You can change a number on the `,(0,n.jsx)(r.strong,{children:`General`}),` tab of the source's configuration window. Numbers go up to 999.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Opening files`}),`
`,(0,n.jsx)(r.p,{children:`Use one of these:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add source → Open file…`}),` in the left rail, or `,(0,n.jsx)(r.code,{children:`Ctrl+O`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Drop files anywhere on the page. The Variables drawer opens with their signals; for a CAN log without a DBC, the Sources drawer opens instead.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Open a log or CSV file to analyse…`}),` in the command palette.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In the desktop application, `,(0,n.jsx)(r.strong,{children:`Add source → Recent`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`You can open several files at once. Each one becomes its own source. A message says `,(0,n.jsx)(r.strong,{children:`Opened [1] name`}),` and offers `,(0,n.jsx)(r.strong,{children:`Configure`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Opening a file does not add its signals to any panel. Choose them in the Variables drawer. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/variables`,children:`Variables and adding signals`}),`.`]}),`
`,(0,n.jsx)(r.h3,{children:`Supported formats`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Format`}),(0,n.jsx)(r.th,{children:`Extensions`}),(0,n.jsx)(r.th,{children:`Notes`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CSV`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.csv`}),`, `,(0,n.jsx)(r.code,{children:`.txt`})]}),(0,n.jsxs)(r.td,{children:[`The first column is the time in seconds, then one column per signal. A unit in brackets, as in `,(0,n.jsx)(r.code,{children:`Vehicle speed [km/h]`}),`, becomes the signal's unit. The Oscilloscope's own CSV export opens too.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vector ASC`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.asc`})}),(0,n.jsx)(r.td,{children:`CAN and CAN FD. Decode with a DBC.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vector BLF`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.blf`})}),(0,n.jsx)(r.td,{children:`CAN and CAN FD. Decode with a DBC.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`candump log`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.log`})}),(0,n.jsxs)(r.td,{children:[`SocketCAN `,(0,n.jsx)(r.code,{children:`candump -l`}),` format. Decode with a DBC.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`MCAP`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.mcap`})}),(0,n.jsx)(r.td,{children:`JSON, ROS 1 and ROS 2 messages.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`MDF 4`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.mf4`}),`, `,(0,n.jsx)(r.code,{children:`.mdf`})]}),(0,n.jsx)(r.td,{children:`Measurement data files.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`PLTX`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.pltx`})}),(0,n.jsxs)(r.td,{children:[`Plotune recordings. CAN frames open as a CAN log. A file with signals and CAN frames opens as two sources, such as `,(0,n.jsx)(r.strong,{children:`run`}),` and `,(0,n.jsx)(r.strong,{children:`run CAN`}),`, on the same time line.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Video`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.mp4`}),`, `,(0,n.jsx)(r.code,{children:`.m4v`}),`, `,(0,n.jsx)(r.code,{children:`.webm`}),`, `,(0,n.jsx)(r.code,{children:`.mov`}),`, `,(0,n.jsx)(r.code,{children:`.mkv`})]}),(0,n.jsxs)(r.td,{children:[`For the `,(0,n.jsx)(r.a,{href:`/docs/workspace/video`,children:`Video`}),` panel. The browser must be able to play the codec.`]})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`A connected extension can add formats of its own: its file types then appear in the file dialog, and the extension reads the file. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/extensions`,children:`Extensions and extension panels`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Large logs are not read in one go: they are read in parts as panels need them. The desktop application also opens logs of several gigabytes, which the browser cannot hold.`}),`
`,(0,n.jsx)(r.h2,{children:`The Sources drawer`}),`
`,(0,n.jsx)(i,{name:`sources-drawer`,alt:`The Sources drawer with two files, [1] wltc-drive with 1800 s and 25 signals and [2] demo-drive with 60 s and 6,900 frames, and the right-click menu of demo-drive: Configure and Remove.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Sources`}),` opens the drawer.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`A source row:`}),` number, name, and a short summary (length and signal or frame count). A CAN log without a DBC says `,(0,n.jsx)(r.strong,{children:`No decoder`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Quick actions`}),` appear on the selected row. `,(0,n.jsx)(r.strong,{children:`More`}),` has the same items as the right-click menu.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Right-click menu:`}),` `,(0,n.jsx)(r.strong,{children:`Configure…`}),` (`,(0,n.jsx)(r.code,{children:`Enter`}),`) and `,(0,n.jsx)(r.strong,{children:`Remove`}),` (`,(0,n.jsx)(r.code,{children:`Delete`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The rail chip`}),` of the same source, in its colour.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The right-click menu has more items when they apply:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Show variables`}),`, on an expanded row, opens the Variables drawer at this source.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Reopen`}),`, on a file that is not open, asks the browser to read the remembered file again. `,(0,n.jsx)(r.strong,{children:`Locate…`}),` picks the file again.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Connect`}),` or `,(0,n.jsx)(r.strong,{children:`Disconnect`}),` (`,(0,n.jsx)(r.strong,{children:`Start`}),` or `,(0,n.jsx)(r.strong,{children:`Stop`}),` for an extension the desktop application started), on a device or a live source.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add to`}),` with the Recorder panels of the canvas, on a live CAN source or channel. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/recorder`,children:`Recorder`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Save as PLTX`}),`, on an open CSV, MF4, MCAP or PLTX file, writes a new PLTX file with every signal over the full length and all of the file's notes. The file you opened does not change. Text and other data that PLTX cannot hold is listed under `,(0,n.jsx)(r.strong,{children:`Not saved`}),` first. So are rows of a large CSV or an MF4 file whose time is far outside the file's, such as 0 from a clock that was not set.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Save as PLTX`}),`, on an open BLF, ASC or candump log, writes every CAN and CAN FD data frame with its time, channel, identifier, direction, flags and bytes, and the file's notes. It needs no DBC. PLTX has no place for remote frames, error frames and other log entries: `,(0,n.jsx)(r.strong,{children:`Not saved`}),` counts them first. The new file opens as a CAN log, with its date and time to better than a microsecond. The CAN source of a PLTX file has the same item, which saves its frames. For the decoded signals, use `,(0,n.jsx)(r.strong,{children:`Save view as PLTX`}),` in the `,(0,n.jsx)(r.a,{href:`/docs/workspace/oscilloscope`,children:`Oscilloscope`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Remove from set`}),` and `,(0,n.jsx)(r.strong,{children:`Close`}),`, on a file of a log set.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Expand a source to see its channels and decoders. The drawer's header has `,(0,n.jsx)(r.strong,{children:`Collapse all`}),`, `,(0,n.jsx)(r.strong,{children:`Add source`}),` and `,(0,n.jsx)(r.strong,{children:`Collapse`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`To show a CAN log or device in a `,(0,n.jsx)(r.a,{href:`/docs/workspace/trace`,children:`Trace`}),`, drag its row, or one of its channels, onto the Trace.`]}),`
`,(0,n.jsx)(r.h2,{children:`The configuration window`}),`
`,(0,n.jsxs)(r.p,{children:[`Select a source and press `,(0,n.jsx)(r.code,{children:`Enter`}),`, or choose `,(0,n.jsx)(r.strong,{children:`Configure…`}),`. Changes apply at once; `,(0,n.jsx)(r.strong,{children:`Done`}),` closes the window.`]}),`
`,(0,n.jsx)(i,{name:`source-configuration`,alt:`The configuration window of [2] demo-drive on the Channels and decoders tab. CAN1 has the DBC button 1 demo-drive.dbc; below are one Add button for DBC files, the channel's list with demo-drive.dbc and its 4 messages, and the Messages filter All, Only and Except.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Source picker.`}),` Switch to another source without closing the window (`,(0,n.jsx)(r.code,{children:`Ctrl+[`}),` and `,(0,n.jsx)(r.code,{children:`Ctrl+]`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Tabs.`}),` `,(0,n.jsx)(r.code,{children:`Ctrl+1`}),` to `,(0,n.jsx)(r.code,{children:`Ctrl+9`}),` switch tabs.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`DBC of each channel.`}),` The button opens a searchable list of the DBCs on this page; picking one adds it to the channel, or removes it when the channel has it. A long name is cut in the middle; hover it for the whole name. Below the table are the selected channel's DBCs in priority order.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add…`}),` picks DBC files, as many as you like at once; you can also drop them here. Each file gets a number. If you have no DBC, `,(0,n.jsx)(r.a,{href:`/docs/workspace/dbc-editor`,children:`draft one from the frames`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Messages`}),` filter: `,(0,n.jsx)(r.strong,{children:`All`}),`, `,(0,n.jsx)(r.strong,{children:`Only`}),` the chosen messages, or all `,(0,n.jsx)(r.strong,{children:`Except`}),` the chosen ones.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Done`}),` closes the window.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The tabs depend on the kind of source:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Source`}),(0,n.jsx)(r.th,{children:`Tabs`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CAN log file`}),(0,n.jsx)(r.td,{children:`General, Channels & decoders, Auto assign, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CSV, MCAP or MDF file`}),(0,n.jsx)(r.td,{children:`General, Columns, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge CAN device, cloud device, CAN interface`}),(0,n.jsx)(r.td,{children:`General, Channels, Decoders, Diagnostics, XCP, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Nexus Edge device`}),(0,n.jsx)(r.td,{children:`General, Channels, Decoders, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge Serial device, serial port`}),(0,n.jsx)(r.td,{children:`General, Port, Decoder, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge I/O device`}),(0,n.jsx)(r.td,{children:`General, Channels, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`MQTT`}),(0,n.jsx)(r.td,{children:`General, Topics, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`DDS`}),(0,n.jsx)(r.td,{children:`General, Topics, Decoders, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`WebSocket`}),(0,n.jsx)(r.td,{children:`General, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`TCP, UDP`}),(0,n.jsx)(r.td,{children:`General, Decoder, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Extension`}),(0,n.jsx)(r.td,{children:`General, Settings, Info`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`General`}),` tab holds the name, number, colour and time offset. For a file it also has `,(0,n.jsx)(r.strong,{children:`Replace…`}),`, which opens another file in its place. For a device or a live source it also has the connection and `,(0,n.jsx)(r.strong,{children:`When opened`}),`: `,(0,n.jsx)(r.strong,{children:`Connect`}),` connects the source when the workspace opens, and for devices `,(0,n.jsx)(r.strong,{children:`Start capture`}),` also starts the capture.`]}),`
`,(0,n.jsx)(r.h2,{children:`DBCs and decoders`}),`
`,(0,n.jsx)(r.p,{children:`A CAN source shows raw frames until a DBC decodes them.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Add a DBC in `,(0,n.jsx)(r.strong,{children:`Channels & decoders`}),` (files) or `,(0,n.jsx)(r.strong,{children:`Decoders`}),` (devices).`]}),`
`,(0,n.jsxs)(r.li,{children:[`You can also drop a `,(0,n.jsx)(r.code,{children:`.dbc`}),` file anywhere on the page. The Sources drawer opens, and you drop the file on the channel row.`]}),`
`,(0,n.jsx)(r.li,{children:`A channel can have several DBCs. They are tried in order and the first one that knows a message decodes it. Drag the rows to change the order.`}),`
`,(0,n.jsx)(r.li,{children:`Decoded signals appear in the Variables drawer, grouped by message.`}),`
`,(0,n.jsxs)(r.li,{children:[`To read or change the DBC file itself, open it in the `,(0,n.jsx)(r.a,{href:`/docs/workspace/dbc-editor`,children:`DBC Editor`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`Auto assign`}),`
`,(0,n.jsxs)(r.p,{children:[`With many DBC files and no list of which one belongs to which channel, open `,(0,n.jsx)(r.strong,{children:`Auto assign`}),` in the configuration window of a log or a log set.`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`Add…`}),` or drop all your DBC files on the page. Each one is compared with the recording; `,(0,n.jsx)(r.strong,{children:`Stop`}),` ends this early and keeps what was found.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Every channel without a DBC shows its best file under `,(0,n.jsx)(r.strong,{children:`Best DBC`}),`. `,(0,n.jsx)(r.strong,{children:`Match`}),` says how well the file fits: the share of the channel's message IDs that the DBC knows, times the share of its signals whose values are inside the DBC's minimum and maximum. Hover it for both counts.`]}),`
`,(0,n.jsx)(r.li,{children:`To take another file, click the button and choose from the list; the best matches come first.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Assign`}),` puts the files on the channels. Before that nothing changes, and a channel that already has a DBC keeps it unless you choose another.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A file below 50% is not suggested, because it is often the wrong one; it stays in the list. The files are read on your computer and never uploaded.`}),`
`,(0,n.jsxs)(r.p,{children:[`Serial sources use a serial decoder instead. Open `,(0,n.jsx)(r.strong,{children:`Serial decoders…`}),` from the command palette, or the `,(0,n.jsx)(r.strong,{children:`Decoder`}),` tab of a serial source. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/serial-decoders`,children:`Serial decoders`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Log sets`}),`
`,(0,n.jsx)(r.p,{children:`A log set opens many log files of one test day together, with one set of decoders.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`Add source → Open log set…`}),` and pick the files.`]}),`
`,(0,n.jsx)(r.li,{children:`The set appears in Sources as one group. Each file keeps its own number.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Configure`}),` the set for its tabs: `,(0,n.jsx)(r.strong,{children:`General`}),` (name, colour, offset of the whole set), `,(0,n.jsx)(r.strong,{children:`Files`}),`, `,(0,n.jsx)(r.strong,{children:`Decoders`}),` and `,(0,n.jsx)(r.strong,{children:`Info`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`On `,(0,n.jsx)(r.strong,{children:`Files`}),`, `,(0,n.jsx)(r.strong,{children:`Place`}),` sets how the files line up on the time axis: `,(0,n.jsx)(r.strong,{children:`By start time`}),` (from the start times in the file headers), `,(0,n.jsx)(r.strong,{children:`From 0`}),`, `,(0,n.jsx)(r.strong,{children:`Manual`}),`, or `,(0,n.jsx)(r.strong,{children:`Clock signal`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Under the files, a time line shows where each file sits. Pick a joint between two files to see one signal on both sides of it.`}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`Placing files by a clock signal`}),`
`,(0,n.jsx)(r.p,{children:`When the file headers disagree with the time the car recorded, place the files by a clock signal that every file holds.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`Place → Clock signal`}),`. Nothing moves yet.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Pick `,(0,n.jsx)(r.strong,{children:`Signal`}),` for one clock signal (in seconds or milliseconds), or `,(0,n.jsx)(r.strong,{children:`H:M:S`}),` for separate hour, minute and second signals. Each button opens the list of the signals every file holds; signals whose names look like a clock come first under `,(0,n.jsx)(r.strong,{children:`Suggested`}),`. Then press `,(0,n.jsx)(r.strong,{children:`Align`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`The files then keep the offsets the clock gives. To fine-tune them, switch to `,(0,n.jsx)(r.strong,{children:`Manual`}),`; another placement ends the clock alignment.`]}),`
`,(0,n.jsx)(r.li,{children:`An hour, minute and second clock carries no date. Midnight is counted inside a file and between files in their start-time order.`}),`
`,(0,n.jsxs)(r.li,{children:[`A file without the clock, or whose clock jumps or never changes, is placed by its header start time and marked `,(0,n.jsx)(r.strong,{children:`Start`}),`. Hover the mark for the reason.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Where the clock moves a file more than one second away from what the header times say, the file shows the difference, for example `,(0,n.jsx)(r.strong,{children:`Δ +2.3 s`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`On `,(0,n.jsx)(r.strong,{children:`Decoders`}),`, set the default decoders per channel. A file can add or replace decoders on its own `,(0,n.jsx)(r.strong,{children:`Channels & decoders`}),` tab.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`A set as one source`}),`
`,(0,n.jsxs)(r.p,{children:[`While the files of a set are open, the set is also one more source with its own number, for example `,(0,n.jsx)(r.code,{children:`[23] Log set 1`}),` after files `,(0,n.jsx)(r.code,{children:`[1]`}),`–`,(0,n.jsx)(r.code,{children:`[22]`}),`. Its signals run across all its files, so one signal shows the whole test day in one line.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Files of one kind join: all MF4, all CAN logs (ASC, BLF) and so on. A set that mixes kinds stays a group of separate files.`}),`
`,(0,n.jsx)(r.li,{children:`Between two files nothing was recorded, so nothing is drawn there. Files less than one second apart count as one continuous recording.`}),`
`,(0,n.jsx)(r.li,{children:`Where two files overlap, the file that starts first holds the time up to its own end.`}),`
`,(0,n.jsxs)(r.li,{children:[`A signal joins when every file that has it agrees on its name, unit and value names. A name that a file holds more than once joins with all its copies only when every file holds it the same number of times; otherwise only the first copy joins. The set's `,(0,n.jsx)(r.strong,{children:`Info`}),` tab lists the signals that did not join, and why.`]}),`
`,(0,n.jsxs)(r.li,{children:[`With a cursor in the Oscilloscope, a signal of the set shows which file holds that time, for example `,(0,n.jsx)(r.code,{children:`[2]`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In a calculation, `,(0,n.jsx)(r.code,{children:`timer()`}),`, `,(0,n.jsx)(r.code,{children:`latch()`}),` and other helpers that keep state start again after the time between two files.`]}),`
`,(0,n.jsx)(r.li,{children:`The files stay their own sources, and you can still pick them one by one in Variables.`}),`
`,(0,n.jsx)(r.li,{children:`The set counts as one source towards the 64.`}),`
`,(0,n.jsxs)(r.li,{children:[`After a reload in the browser, pick the set's files again with `,(0,n.jsx)(r.strong,{children:`Open…`}),` on its `,(0,n.jsx)(r.strong,{children:`Files`}),` tab. One pick reopens them all, and the set gets its old number back.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Time offsets`}),`
`,(0,n.jsxs)(r.p,{children:[`Each source has a time offset in seconds, on its `,(0,n.jsx)(r.strong,{children:`General`}),` tab. Use it to line up a log with a video, or two logs recorded with different clocks. Type the number of seconds, for example `,(0,n.jsx)(r.code,{children:`12.5`}),` or `,(0,n.jsx)(r.code,{children:`-3`}),`.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`A video source has its offset in the Video panel and in its right-click menu (`,(0,n.jsx)(r.strong,{children:`Time offset`}),`, `,(0,n.jsx)(r.code,{children:`O`}),`). See `,(0,n.jsx)(r.a,{href:`/docs/workspace/video`,children:`Video`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In the Oscilloscope, hold `,(0,n.jsx)(r.code,{children:`Alt`}),` and drag a source's lane in the overview below the plot to shift it. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/oscilloscope`,children:`Oscilloscope`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`A log set's offset is added to the offset of each of its files.`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};