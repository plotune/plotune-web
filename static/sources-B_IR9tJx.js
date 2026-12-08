import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What a source is`}),`
`,(0,n.jsx)(r.p,{children:`A source is anything that brings signals into the workspace: an open log file, a log set, a Bridge device, a local CAN interface or serial port (Plotune Desktop Application only), or a calculation.`}),`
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
`,(0,n.jsx)(r.li,{children:`Reopening the same file (same name and size) gives it its old number back, so panels that used its signals find them again.`}),`
`,(0,n.jsxs)(r.li,{children:[`You can change a number on the `,(0,n.jsx)(r.strong,{children:`General`}),` tab of the source's configuration window. Numbers go up to 999.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Opening files`}),`
`,(0,n.jsx)(r.p,{children:`Use one of these:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add source → Open file…`}),` in the left rail, or `,(0,n.jsx)(r.code,{children:`Ctrl+O`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Drop files onto the left rail or the Sources drawer.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Open a log or CSV file to analyse…`}),` in the command palette.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In the desktop application, `,(0,n.jsx)(r.strong,{children:`Add source → Recent`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`You can open several files at once. Each one becomes its own source. A message says `,(0,n.jsx)(r.strong,{children:`Opened [1] name`}),` and offers `,(0,n.jsx)(r.strong,{children:`Configure`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Opening a file does not add its signals to any panel. Choose them in the Variables drawer, or right-click the source and choose `,(0,n.jsx)(r.strong,{children:`Open in Oscilloscope`}),`.`]}),`
`,(0,n.jsx)(r.h3,{children:`Supported formats`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Format`}),(0,n.jsx)(r.th,{children:`Extensions`}),(0,n.jsx)(r.th,{children:`Notes`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CSV`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.csv`}),`, `,(0,n.jsx)(r.code,{children:`.txt`})]}),(0,n.jsxs)(r.td,{children:[`The first column is the time in seconds, then one column per signal. A unit in brackets, as in `,(0,n.jsx)(r.code,{children:`Vehicle speed [km/h]`}),`, becomes the signal's unit. The Oscilloscope's own CSV export opens too.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vector ASC`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.asc`})}),(0,n.jsx)(r.td,{children:`CAN and CAN FD. Decode with a DBC.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vector BLF`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.blf`})}),(0,n.jsx)(r.td,{children:`CAN and CAN FD. Decode with a DBC.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`candump log`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.log`})}),(0,n.jsxs)(r.td,{children:[`SocketCAN `,(0,n.jsx)(r.code,{children:`candump -l`}),` format. Decode with a DBC.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`MCAP`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.mcap`})}),(0,n.jsx)(r.td,{children:`JSON, ROS 1 and ROS 2 messages.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`MDF 4`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.mf4`}),`, `,(0,n.jsx)(r.code,{children:`.mdf`})]}),(0,n.jsx)(r.td,{children:`Measurement data files.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`PLTX`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`.pltx`})}),(0,n.jsx)(r.td,{children:`Plotune recordings. Desktop application only.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Video`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`.mp4`}),`, `,(0,n.jsx)(r.code,{children:`.m4v`}),`, `,(0,n.jsx)(r.code,{children:`.webm`}),`, `,(0,n.jsx)(r.code,{children:`.mov`}),`, `,(0,n.jsx)(r.code,{children:`.mkv`})]}),(0,n.jsxs)(r.td,{children:[`For the `,(0,n.jsx)(r.a,{href:`/docs/workspace/video`,children:`Video`}),` panel. The browser must be able to play the codec.`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`Large logs are not read in one go: they are read in parts as panels need them. The desktop application also opens logs of several gigabytes, which the browser cannot hold.`}),`
`,(0,n.jsx)(r.h2,{children:`The Sources drawer`}),`
`,(0,n.jsx)(i,{name:`sources-drawer`,alt:`The Sources drawer with two files, [1] wltc-drive with 1800 s and 25 signals and [2] ev-drive with 180 s and 19,803 frames, and the right-click menu of ev-drive: Configure, Open in Oscilloscope, Show in Trace and Remove.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Sources`}),` opens the drawer.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`A source row:`}),` number, name, and a short summary (length and signal or frame count).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Quick actions`}),` appear on the selected row. `,(0,n.jsx)(r.strong,{children:`More`}),` has the same items as the right-click menu.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Right-click menu:`}),` `,(0,n.jsx)(r.strong,{children:`Configure…`}),` (`,(0,n.jsx)(r.code,{children:`Enter`}),`), `,(0,n.jsx)(r.strong,{children:`Open in Oscilloscope`}),`, `,(0,n.jsx)(r.strong,{children:`Show in Trace`}),` (CAN logs only), and `,(0,n.jsx)(r.strong,{children:`Remove`}),` (`,(0,n.jsx)(r.code,{children:`Delete`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The rail chip`}),` of the same source, in its colour.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Expand a source to see its channels and decoders. The drawer's header has `,(0,n.jsx)(r.strong,{children:`Collapse all`}),`, `,(0,n.jsx)(r.strong,{children:`Add source`}),` and `,(0,n.jsx)(r.strong,{children:`Collapse`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`The configuration window`}),`
`,(0,n.jsxs)(r.p,{children:[`Select a source and press `,(0,n.jsx)(r.code,{children:`Enter`}),`, or choose `,(0,n.jsx)(r.strong,{children:`Configure…`}),`. Changes apply at once; `,(0,n.jsx)(r.strong,{children:`Done`}),` closes the window.`]}),`
`,(0,n.jsx)(i,{name:`source-configuration`,alt:`The configuration window of [2] ev-drive on the Channels and decoders tab. CAN1 has the decoder ev-drive.dbc with 3 messages; below are the DBC buttons Add and Use existing, and the Messages filter All, Only and Except.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Source picker.`}),` Switch to another source without closing the window (`,(0,n.jsx)(r.code,{children:`Ctrl+[`}),` and `,(0,n.jsx)(r.code,{children:`Ctrl+]`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Tabs.`}),` `,(0,n.jsx)(r.code,{children:`Ctrl+1`}),` to `,(0,n.jsx)(r.code,{children:`Ctrl+9`}),` switch tabs.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Decoders of the channel`}),`, in priority order.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add…`}),` picks a DBC file. `,(0,n.jsx)(r.strong,{children:`Use existing`}),` reuses a DBC that is already in the workspace.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Messages`}),` filter: `,(0,n.jsx)(r.strong,{children:`All`}),`, `,(0,n.jsx)(r.strong,{children:`Only`}),` the chosen messages, or all `,(0,n.jsx)(r.strong,{children:`Except`}),` the chosen ones.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Done`}),` closes the window.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The tabs depend on the kind of source:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Source`}),(0,n.jsx)(r.th,{children:`Tabs`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CAN log file`}),(0,n.jsx)(r.td,{children:`General, Channels & decoders, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CSV, MCAP or MDF file`}),(0,n.jsx)(r.td,{children:`General, Columns, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge CAN device`}),(0,n.jsx)(r.td,{children:`General, Channels, Decoders, Diagnostics, XCP, Info`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge Serial device`}),(0,n.jsx)(r.td,{children:`General, Port, Decoder, Info`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`General`}),` tab holds the name, number, colour and time offset. For a file it also has `,(0,n.jsx)(r.strong,{children:`Replace…`}),`, which opens another file in its place. For a device it also has the connection (local network or Plotune cloud) and what to do `,(0,n.jsx)(r.strong,{children:`On open`}),` (connect, start capture).`]}),`
`,(0,n.jsx)(r.h2,{children:`DBCs and decoders`}),`
`,(0,n.jsx)(r.p,{children:`A CAN source shows raw frames until a DBC decodes them.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Add a DBC on the channel in `,(0,n.jsx)(r.strong,{children:`Channels & decoders`}),` (files) or `,(0,n.jsx)(r.strong,{children:`Decoders`}),` (devices).`]}),`
`,(0,n.jsxs)(r.li,{children:[`You can also drop a `,(0,n.jsx)(r.code,{children:`.dbc`}),` file on the rail. The Sources drawer opens, and you drop the file on the channel row.`]}),`
`,(0,n.jsx)(r.li,{children:`A channel can have several DBCs. They are tried in order and the first one that knows a message decodes it. Drag the rows to change the order.`}),`
`,(0,n.jsx)(r.li,{children:`Decoded signals appear in the Variables drawer, grouped by message.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Serial sources use a serial decoder instead. Open `,(0,n.jsx)(r.strong,{children:`Serial decoders…`}),` from the command palette, or the `,(0,n.jsx)(r.strong,{children:`Decoder`}),` tab of a Bridge Serial device.`]}),`
`,(0,n.jsx)(r.h2,{children:`Log sets`}),`
`,(0,n.jsx)(r.p,{children:`A log set opens many log files of one test day together, with one set of decoders.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`Add source → Open log set…`}),` and pick the files.`]}),`
`,(0,n.jsx)(r.li,{children:`The set appears in Sources as one group. Each file keeps its own number.`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Configure`}),` the set for its tabs: `,(0,n.jsx)(r.strong,{children:`General`}),` (name, colour, offset of the whole set), `,(0,n.jsx)(r.strong,{children:`Files`}),`, `,(0,n.jsx)(r.strong,{children:`Decoders`}),` and `,(0,n.jsx)(r.strong,{children:`Info`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`On `,(0,n.jsx)(r.strong,{children:`Files`}),`, `,(0,n.jsx)(r.strong,{children:`Place`}),` sets how the files line up on the time axis: `,(0,n.jsx)(r.strong,{children:`By start time`}),` (from the start times in ASC and BLF headers), `,(0,n.jsx)(r.strong,{children:`From 0`}),`, or `,(0,n.jsx)(r.strong,{children:`Manual`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`On `,(0,n.jsx)(r.strong,{children:`Decoders`}),`, set the default decoders per channel. A file can add or replace decoders on its own `,(0,n.jsx)(r.strong,{children:`Channels & decoders`}),` tab.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Time offsets`}),`
`,(0,n.jsxs)(r.p,{children:[`Each source has a time offset in seconds, on its `,(0,n.jsx)(r.strong,{children:`General`}),` tab. Use it to line up a log with a video, or two logs recorded with different clocks. Type the number of seconds, for example `,(0,n.jsx)(r.code,{children:`12.5`}),` or `,(0,n.jsx)(r.code,{children:`-3`}),`.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`A video source has its offset in the Video panel and in its right-click menu (`,(0,n.jsx)(r.strong,{children:`Time offset`}),`, `,(0,n.jsx)(r.code,{children:`O`}),`). See `,(0,n.jsx)(r.a,{href:`/docs/workspace/video`,children:`Video`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In the Oscilloscope, hold `,(0,n.jsx)(r.code,{children:`Alt`}),` and drag a source's lane in the overview below the plot to shift it. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/oscilloscope`,children:`Oscilloscope`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`A log set's offset is added to the offset of each of its files.`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};