import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsx)(r.p,{children:`The Trace lists CAN and CAN FD frames: live from connected devices, or from a log file. It has three views:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Time:`}),` every frame in time order.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`By ID:`}),` one row per identifier, with its count, cycle time and last data.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`ISO-TP:`}),` reassembled ISO-TP messages, with the UDS service name.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`With a DBC on the channel, each frame shows its message name, and you can expand it to its signals.`}),`
`,(0,n.jsx)(i,{name:`trace`,alt:`A Trace of the log [2] demo-drive in the Time view, with the channel chip CAN1 chosen. Columns Time, Channel, Dir, ID, Name, Len, Flags and Data list the frames EngineStatus, VehicleDynamics, BrakeStatus and Transmission. Callouts mark the source, the view switch, Filter, More and the Name column.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`What the Trace shows.`}),` For a log, its source number and name. For live data, `,(0,n.jsx)(r.strong,{children:`Live`}),`, or `,(0,n.jsx)(r.strong,{children:`Paused`}),` with the time.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`View:`}),` `,(0,n.jsx)(r.strong,{children:`Time`}),`, `,(0,n.jsx)(r.strong,{children:`By ID`}),` and `,(0,n.jsx)(r.strong,{children:`ISO-TP`}),` (`,(0,n.jsx)(r.code,{children:`Alt+1`}),` to `,(0,n.jsx)(r.code,{children:`Alt+3`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Filter`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+F`}),`) opens the filter row.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`More`}),` has the display options.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Name`}),` of the message from the DBC.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Showing a Trace`}),`
`,(0,n.jsx)(r.p,{children:`A new Trace shows nothing until you choose what it shows:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Drag`}),` a CAN log, a device or one of their CAN channels from the Sources drawer onto the Trace.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Or press `,(0,n.jsx)(r.strong,{children:`Filter`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+F`}),`) and turn on the channel chips you want. A chip is named after its source and channel, for example `,(0,n.jsx)(r.code,{children:`[2] CAN1`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A log gives a static Trace: it has no Follow or Pause. Live channels of connected devices scroll as frames arrive.`}),`
`,(0,n.jsx)(r.p,{children:`What an empty Trace says:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Message`}),(0,n.jsx)(r.th,{children:`Meaning`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`No CAN channels`})}),(0,n.jsx)(r.td,{children:`No open source has a CAN channel. Open a CAN log or add a device.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`No channel chosen`})}),(0,n.jsx)(r.td,{children:`There are CAN channels, but none is turned on in this Trace.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`No matches`})}),(0,n.jsx)(r.td,{children:`The filter hides every frame.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`No frames`})}),(0,n.jsx)(r.td,{children:`The chosen channels have no frames yet.`})]})]})]}),`
`,(0,n.jsx)(r.h2,{children:`The views`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Time.`}),` Columns: Time, Channel (`,(0,n.jsx)(r.code,{children:`[n] CANx`}),`), Dir, ID, Name, Len, Flags (FD, BRS, ESI) and Data. Double-click a frame, or press its chevron, to expand it to its decoded signals. Drag a signal from there to an Oscilloscope. Bus state changes, frames lost and error frames appear as event rows in colour.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`By ID.`}),` One row per source, channel, identifier and direction: Count, Cycle (mean) and the last Data. Bytes that changed within the last second are shown in colour. Expand a row for the rate, the minimum and maximum cycle, the last time and the decoded signals.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`ISO-TP.`}),` Reassembled messages with time, channel, ID, length, frame count, service name and data. Select a message to see its payload in hex and ASCII beside its frames. Incomplete transfers and negative responses are shown in red.`]}),`
`,(0,n.jsx)(r.p,{children:`On narrow panels, some columns are hidden. On a phone, the Trace opens in By ID.`}),`
`,(0,n.jsx)(r.h2,{children:`Filter`}),`
`,(0,n.jsxs)(r.p,{children:[`The filter row has a search field and one chip per CAN channel, plus `,(0,n.jsx)(r.strong,{children:`Rx`}),` and `,(0,n.jsx)(r.strong,{children:`Tx`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`The search finds:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`identifiers: `,(0,n.jsx)(r.code,{children:`1A0`}),`, `,(0,n.jsx)(r.code,{children:`0x1A0`}),`, ranges `,(0,n.jsx)(r.code,{children:`1A0-1AF`}),`, prefixes `,(0,n.jsx)(r.code,{children:`18DA*`}),`;`]}),`
`,(0,n.jsx)(r.li,{children:`message and signal names;`}),`
`,(0,n.jsxs)(r.li,{children:[`data bytes anywhere in the frame: `,(0,n.jsx)(r.code,{children:`02 1F`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Right-click a channel chip for `,(0,n.jsx)(r.strong,{children:`Only this`}),` and `,(0,n.jsx)(r.strong,{children:`All`}),`. The filter changes only the view: the capture goes on, and a recording still gets every frame.`]}),`
`,(0,n.jsx)(r.h2,{children:`Follow and Pause`}),`
`,(0,n.jsx)(r.p,{children:`For live data only:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Follow`}),` keeps the newest frame in view. It switches off when you scroll up, select or expand a row. `,(0,n.jsx)(r.code,{children:`End`}),` turns it on again.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Pause`}),` (`,(0,n.jsx)(r.code,{children:`Space`}),`) freezes the list. The capture goes on.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`The More menu`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Item`}),(0,n.jsx)(r.th,{children:`Choices`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Numbers`}),(0,n.jsx)(r.td,{children:`Hex or Decimal`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Time`}),(0,n.jsx)(r.td,{children:`Since capture start, or Δ to the previous frame`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`ISO-TP`}),(0,n.jsx)(r.td,{children:`Treat any ISO-TP-looking identifier as ISO-TP`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Copy selected row`}),(0,n.jsx)(r.td,{children:`Copies the frame as text`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Clear`}),(0,n.jsx)(r.td,{children:`Empties the list of live frames (live data only)`})]})]})]}),`
`,(0,n.jsx)(r.h2,{children:`Keys`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Key`}),(0,n.jsx)(r.th,{children:`Action`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`Alt+1`}),` / `,(0,n.jsx)(r.code,{children:`Alt+2`}),` / `,(0,n.jsx)(r.code,{children:`Alt+3`})]}),(0,n.jsx)(r.td,{children:`Time / By ID / ISO-TP`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Ctrl+F`})}),(0,n.jsx)(r.td,{children:`Filter`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Space`})}),(0,n.jsx)(r.td,{children:`Pause (live)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`End`})}),(0,n.jsx)(r.td,{children:`Follow (live)`})]})]})]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};