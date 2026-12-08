import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsxs)(r.p,{children:[`The Generator sends things: raw CAN frames, DBC messages and serial commands. Items are kept in named `,(0,n.jsx)(r.strong,{children:`lists`}),`, saved with the workspace. Each item is sent once, or periodically every N milliseconds.`]}),`
`,(0,n.jsxs)(r.p,{children:[`The Generator needs a connected device to send to. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/bridge-devices`,children:`Bridge devices`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`The panel`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Title row:`}),` `,(0,n.jsx)(r.strong,{children:`Stop all`}),`, shown only while any item runs, and `,(0,n.jsx)(r.strong,{children:`More`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`List bar:`}),` the list picker, the number of items, and `,(0,n.jsx)(r.strong,{children:`+`}),` to add an item.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Rows:`}),` one per item, with a running dot, the kind (raw or DBC), the name, the channel `,(0,n.jsx)(r.code,{children:`[n] CANx`}),`, the ID, the data, and `,(0,n.jsx)(r.strong,{children:`Every`}),` (`,(0,n.jsx)(r.code,{children:`Once`}),` or the period, for example `,(0,n.jsx)(r.code,{children:`100 ms`}),`). The last column is the action: `,(0,n.jsx)(r.strong,{children:`▶ Send`}),` or `,(0,n.jsx)(r.strong,{children:`▶ Start`}),`, and `,(0,n.jsx)(r.strong,{children:`■ Stop`}),` while it runs.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Editor:`}),` shown below the list while an item is selected.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Adding an item`}),`
`,(0,n.jsxs)(r.p,{children:[`Press `,(0,n.jsx)(r.strong,{children:`+`}),` in the list bar and choose:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Raw frame:`}),` set the channel, the ID (11 or 29 bit), Classic or FD (with BRS), the length (up to 64 bytes for FD) and the data. Type or paste the data as `,(0,n.jsx)(r.code,{children:`02 10 03`}),`, `,(0,n.jsx)(r.code,{children:`021003`}),` or `,(0,n.jsx)(r.code,{children:`0x02,0x10,0x03`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`A DBC message`}),` from the databases of a channel: set each signal as a physical value with its unit. Value tables are lists to choose from. `,(0,n.jsx)(r.strong,{children:`Auto Counter`}),` and `,(0,n.jsx)(r.strong,{children:`Auto CRC-8`}),` fill counter and checksum signals for you.
A list can also hold `,(0,n.jsx)(r.strong,{children:`serial commands`}),`: text or hex with a line ending, sent to a serial port. The Terminal's `,(0,n.jsx)(r.strong,{children:`Saved commands`}),` are such items. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/terminal`,children:`Terminal`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`In the editor, choose `,(0,n.jsx)(r.strong,{children:`Once`}),` or `,(0,n.jsx)(r.strong,{children:`Every`}),` and type the period in ms (1 to 60 000). `,(0,n.jsx)(r.code,{children:`↑`}),` and `,(0,n.jsx)(r.code,{children:`↓`}),` change it by 1, with `,(0,n.jsx)(r.code,{children:`Shift`}),` by 10.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Edits are applied when you press `,(0,n.jsx)(r.code,{children:`Enter`}),`, press `,(0,n.jsx)(r.code,{children:`Tab`}),` or leave the field. An item that is running takes the change at its next send.`]}),`
`,(0,n.jsx)(r.h2,{children:`Sending`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`▶ Send`}),` sends a Once item now.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`▶ Start`}),` starts a periodic item. `,(0,n.jsx)(r.strong,{children:`■ Stop`}),` stops it.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`More → Start all periodic`}),` starts every periodic item of the list.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Stop all`}),` stops every running item of this Generator.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`While anything is sending, the top bar shows `,(0,n.jsx)(r.strong,{children:`↑ n sending`}),` on every canvas. Its popover lists each running item with `,(0,n.jsx)(r.strong,{children:`Stop`}),`, and `,(0,n.jsx)(r.strong,{children:`Stop all`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+.`}),`).`]}),`
`,(0,n.jsx)(r.p,{children:`Safety rules:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Nothing starts by itself. After a reload or a reconnect, every item is stopped.`}),`
`,(0,n.jsx)(r.li,{children:`Closing a Generator stops its items.`}),`
`,(0,n.jsx)(r.li,{children:`A lost link or a bus off stops the items on that device. The row says why it stopped.`}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Lists`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`More`}),` has `,(0,n.jsx)(r.strong,{children:`New list`}),`, `,(0,n.jsx)(r.strong,{children:`Rename list…`}),`, `,(0,n.jsx)(r.strong,{children:`Duplicate list`}),` and `,(0,n.jsx)(r.strong,{children:`Delete list`}),`. The list picker switches between the lists of the workspace. Two Generators can show different lists.`]}),`
`,(0,n.jsx)(r.h2,{children:`Row menu and keys`}),`
`,(0,n.jsxs)(r.p,{children:[`Right-click a row for `,(0,n.jsx)(r.strong,{children:`Send`}),`, `,(0,n.jsx)(r.strong,{children:`Start`}),` or `,(0,n.jsx)(r.strong,{children:`Stop`}),`, `,(0,n.jsx)(r.strong,{children:`Duplicate`}),`, `,(0,n.jsx)(r.strong,{children:`Copy as hex`}),` and `,(0,n.jsx)(r.strong,{children:`Delete`}),`.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Key`}),(0,n.jsx)(r.th,{children:`Action`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`↑`}),` `,(0,n.jsx)(r.code,{children:`↓`})]}),(0,n.jsx)(r.td,{children:`Select the previous or next item`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Enter`})}),(0,n.jsx)(r.td,{children:`Send, start or stop the selected item`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Delete`})}),(0,n.jsx)(r.td,{children:`Remove the selected item`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Esc`})}),(0,n.jsx)(r.td,{children:`Close the editor`})]})]})]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};