import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsxs)(r.p,{children:[`The Terminal shows serial traffic and sends commands. One Terminal can show the ports of every serial source together: Bridge Serial devices, the serial ports of the computer, and in the Plotune Desktop Application TCP and UDP sources. `,(0,n.jsx)(r.strong,{children:`Text`}),` and `,(0,n.jsx)(r.strong,{children:`Hex`}),` are two views of the same bytes.`]}),`
`,(0,n.jsx)(r.p,{children:`A new Terminal shows no port. Turn on the ports you want with the port chips of the filter row.`}),`
`,(0,n.jsx)(r.h2,{children:`Toolbar`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Button`}),(0,n.jsx)(r.th,{children:`What it does`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`Text`}),` / `,(0,n.jsx)(r.strong,{children:`Hex`})]}),(0,n.jsxs)(r.td,{children:[`The view (`,(0,n.jsx)(r.code,{children:`Ctrl+1`}),` / `,(0,n.jsx)(r.code,{children:`Ctrl+2`}),`, or `,(0,n.jsx)(r.code,{children:`Alt+1`}),` / `,(0,n.jsx)(r.code,{children:`Alt+2`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Filter`})}),(0,n.jsx)(r.td,{children:`Opens the filter row`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Follow`})}),(0,n.jsx)(r.td,{children:`Keeps the newest line in view`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Pause`})}),(0,n.jsxs)(r.td,{children:[`Freezes the view (`,(0,n.jsx)(r.code,{children:`Space`}),`); the data keeps arriving`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Port settings`})}),(0,n.jsx)(r.td,{children:`Opens the configuration window of the port's source`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`More`})}),(0,n.jsx)(r.td,{children:`Time format, text options, copy, export and clear`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`More`}),` has:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Time:`}),` `,(0,n.jsx)(r.strong,{children:`Timestamps`}),`, `,(0,n.jsx)(r.strong,{children:`Seconds since start`}),` or `,(0,n.jsx)(r.strong,{children:`Wall clock`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Text:`}),` `,(0,n.jsx)(r.strong,{children:`Show line endings`}),` and `,(0,n.jsx)(r.strong,{children:`Show empty lines`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Copy selection`}),`, `,(0,n.jsx)(r.strong,{children:`Export text`}),` (a `,(0,n.jsx)(r.code,{children:`.txt`}),` file) and `,(0,n.jsx)(r.strong,{children:`Clear view`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Filter`}),`
`,(0,n.jsx)(r.p,{children:`The filter row has:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`one chip per port: click to show or hide it, right-click for `,(0,n.jsx)(r.strong,{children:`Only this`}),` and `,(0,n.jsx)(r.strong,{children:`All`}),`;`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Rx`}),` and `,(0,n.jsx)(r.strong,{children:`Tx`}),` chips;`]}),`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`Decoded`}),` chip for frames matched by the port's decoder;`]}),`
`,(0,n.jsxs)(r.li,{children:[`a search field for text or hex bytes. `,(0,n.jsx)(r.code,{children:`Esc`}),` clears it, and a second `,(0,n.jsx)(r.code,{children:`Esc`}),` closes the filter.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Text and Hex`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Text`}),` splits lines at LF, CR or CRLF. A run of four or more bytes that are not text is one mark, such as `,(0,n.jsx)(r.code,{children:`36 B binary`}),`. Click it to see those bytes in the Hex view.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Hex`}),` shows the bytes with their ASCII beside them.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Sent and received bytes are never mixed in one row. Lost bytes appear as a `,(0,n.jsx)(r.strong,{children:`Lost`}),` row.`]}),`
`,(0,n.jsx)(r.li,{children:`With a serial decoder on the port, a frame the decoder matched is one mark with the decoder's fields. The decoded fields are also signals in the Variables drawer, so you can plot them.`}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Sending`}),`
`,(0,n.jsx)(r.p,{children:`The send bar at the bottom has:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`the `,(0,n.jsx)(r.strong,{children:`port picker`}),`;`]}),`
`,(0,n.jsxs)(r.li,{children:[`the `,(0,n.jsx)(r.strong,{children:`Command`}),` field;`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Text`}),` or `,(0,n.jsx)(r.strong,{children:`Hex`}),`;`]}),`
`,(0,n.jsxs)(r.li,{children:[`the `,(0,n.jsx)(r.strong,{children:`line ending`}),` added to each command;`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Saved commands`}),`;`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Send`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Type a command and press `,(0,n.jsx)(r.code,{children:`Enter`}),`. `,(0,n.jsx)(r.code,{children:`↑`}),` and `,(0,n.jsx)(r.code,{children:`↓`}),` go through the history of the port (up to 50 commands, saved with the workspace). `,(0,n.jsx)(r.code,{children:`Esc`}),` clears the field. If the port cannot send, the command stays in the field with the reason, for example `,(0,n.jsx)(r.strong,{children:`Refused · not connected`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Saved commands`}),` are kept as items of a Generator list. They can also be sent periodically from the `,(0,n.jsx)(r.a,{href:`/docs/workspace/generator`,children:`Generator`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`For a port that has modem lines (serial ports of the computer), the send bar shows them: `,(0,n.jsx)(r.strong,{children:`DTR`}),` and `,(0,n.jsx)(r.strong,{children:`RTS`}),` can be switched, and `,(0,n.jsx)(r.strong,{children:`CTS`}),`, `,(0,n.jsx)(r.strong,{children:`DSR`}),`, `,(0,n.jsx)(r.strong,{children:`DCD`}),` and `,(0,n.jsx)(r.strong,{children:`RI`}),` light up when they are on. Bridge Serial has no modem lines.`]}),`
`,(0,n.jsx)(r.h2,{children:`Keys`}),`
`,(0,n.jsx)(r.p,{children:`Click the list first.`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Key`}),(0,n.jsx)(r.th,{children:`Action`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`Ctrl+1`}),` / `,(0,n.jsx)(r.code,{children:`Ctrl+2`})]}),(0,n.jsx)(r.td,{children:`Text / Hex`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`↑`}),` `,(0,n.jsx)(r.code,{children:`↓`})]}),(0,n.jsx)(r.td,{children:`Select the previous or next row`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Space`})}),(0,n.jsx)(r.td,{children:`Pause or resume`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`End`})}),(0,n.jsx)(r.td,{children:`Follow the newest row`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`Esc`})}),(0,n.jsx)(r.td,{children:`Clear the selection`})]})]})]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};