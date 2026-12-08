import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsx)(r.p,{children:`Calibration reads and writes the characteristics of an A2L file: single values, value blocks, curves and maps. It works in two ways:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Online,`}),` on an ECU over XCP on CAN, through a connected device.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Offline,`}),` on a memory image: an A2L with its Intel HEX or Motorola S-record file. Open it with `,(0,n.jsx)(r.strong,{children:`Add source → Open calibration image…`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Setting up the connection`}),`
`,(0,n.jsxs)(r.p,{children:[`The A2L and the XCP settings of a device are on the `,(0,n.jsx)(r.strong,{children:`XCP`}),` tab of its configuration window. In the panel:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Pick the connection in the `,(0,n.jsx)(r.strong,{children:`XCP chip`}),`. It lists each source with its number, A2L and channel. A new panel has no connection until you pick one.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Connect`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`The gear (`,(0,n.jsx)(r.strong,{children:`XCP settings`}),`) opens the XCP tab of that source.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Below the title row, the status strip shows the XCP state, the protection state with `,(0,n.jsx)(r.strong,{children:`Unlock`}),`, the active page, the EPK of the A2L (marked when the ECU's identification differs), and the key function's file name.`]}),`
`,(0,n.jsx)(r.h2,{children:`The panel`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Browser`}),` (wide panels): search over names, long names and addresses, the filters `,(0,n.jsx)(r.strong,{children:`All`}),`, `,(0,n.jsx)(r.strong,{children:`Watched`}),` and `,(0,n.jsx)(r.strong,{children:`Differs`}),`, and the A2L's FUNCTION folders. More can switch the folders to GROUP.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Watch list:`}),` named lists of the characteristics you work on. `,(0,n.jsx)(r.strong,{children:`Add characteristic`}),` opens a finder over the A2L. A single value has its field in the row; curves, maps and blocks open the editor.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Editor:`}),` shown while an item is selected. `,(0,n.jsx)(r.code,{children:`Esc`}),` closes it.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`On narrow panels, the browser is hidden and the editor replaces the list, with a way back.`}),`
`,(0,n.jsx)(r.h2,{children:`Writing values`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Type a new value and press `,(0,n.jsx)(r.code,{children:`Enter`}),`. Every write is read back from the ECU. The value stays marked until the read-back matches; a mismatch shows `,(0,n.jsx)(r.strong,{children:`Read back`}),` with the value the ECU holds.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Undo:`}),` `,(0,n.jsx)(r.code,{children:`Ctrl+Z`}),` undoes the newest write; the row's undo icon undoes that characteristic's last write.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Curves:`}),` drag points up or down, or edit the table. One write on release; `,(0,n.jsx)(r.code,{children:`Esc`}),` cancels.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Maps:`}),` select cells and type an expression in the one field: `,(0,n.jsx)(r.code,{children:`n`}),` sets, `,(0,n.jsx)(r.code,{children:`+n`}),`, `,(0,n.jsx)(r.code,{children:`-n`}),`, `,(0,n.jsx)(r.code,{children:`*n`}),` and `,(0,n.jsx)(r.code,{children:`/n`}),` change. A preview shows the result before it is written. The values are rounded to the raw step and checked against the limits; if any cell fails, nothing is written. An optional 3-D view is in `,(0,n.jsx)(r.strong,{children:`View`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`The `,(0,n.jsx)(r.strong,{children:`operating point`}),` of a curve or map is outlined while its editor is open, when the A2L names an input measurement.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Nothing is written while the page is locked, on the reference page, or while another write is on the bus.`}),`
`,(0,n.jsx)(r.h2,{children:`Pages, comparison and datasets`}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`Working / Reference`}),` switch sets the page of segment 0. `,(0,n.jsx)(r.strong,{children:`More`}),` has:`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Item`}),(0,n.jsx)(r.th,{children:`What it does`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Store in ECU`})}),(0,n.jsx)(r.td,{children:`Asks the ECU to store the calibration`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Copy working → reference`})}),(0,n.jsx)(r.td,{children:`Copies the working page to the reference page`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Freeze segment 0`})}),(0,n.jsx)(r.td,{children:`Freezes the segment`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Differences`})}),(0,n.jsxs)(r.td,{children:[`Compares with the reference page, or with a dataset file (`,(0,n.jsx)(r.strong,{children:`Compare with file…`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Export DCM…`})}),(0,n.jsx)(r.td,{children:`Writes the watch list's values as a DCM dataset`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Import DCM…`})}),(0,n.jsx)(r.td,{children:`Reads a DCM dataset, previews the changes and writes them`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`Reset all to reference`})}),(0,n.jsx)(r.td,{children:`Writes the reference values of the watch list back to the working page`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`XCP settings`})}),(0,n.jsx)(r.td,{children:`Opens the XCP tab of the source`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Store, Copy, Freeze, Import and Reset carry a `,(0,n.jsx)(r.strong,{children:`◆`}),`: press a second time within 4 seconds to run them. Page actions are offered only when the A2L and the ECU support them.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Differences`}),` shows the other value in each differing cell and dims the rest. A grey dot marks a characteristic that differs, in the browser and in the watch list.`]}),`
`,(0,n.jsx)(r.h2,{children:`Security access`}),`
`,(0,n.jsxs)(r.p,{children:[`When the ECU's calibration resource is locked, unlock it with a `,(0,n.jsx)(r.strong,{children:`key function`}),` in JavaScript, set on the XCP tab. It runs in an isolated sandbox with no network access. With `,(0,n.jsx)(r.strong,{children:`Unlock on connect`}),`, it runs when you press Connect; otherwise press `,(0,n.jsx)(r.strong,{children:`Unlock`}),`. It never runs by itself on a reload or a reconnect.`]}),`
`,(0,n.jsx)(r.h2,{children:`Offline images`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Open calibration image…`}),` opens an A2L with its Intel HEX or S-record file. The file is checked line by line; a file with errors is not opened, and the message names the first error.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`The same panel edits the image. Characteristics whose bytes the image does not hold show `,(0,n.jsx)(r.code,{children:`—`}),` and are counted when the image opens.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Export DCM…`}),` writes the values as a dataset.`]}),`
`,(0,n.jsx)(r.li,{children:`When the modified image is written back, only the data records whose bytes changed are rewritten. Everything else in the file stays as it was. An edit never adds bytes the file did not hold.`}),`
`,(0,n.jsx)(r.li,{children:`The EPK in the image is compared with the A2L's.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Measurement polling for the operating point counts as sending: it appears in the top bar's `,(0,n.jsx)(r.strong,{children:`↑ n sending`}),`, and `,(0,n.jsx)(r.strong,{children:`Stop all`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+.`}),`) stops it.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};