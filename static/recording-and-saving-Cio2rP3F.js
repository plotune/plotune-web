import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`Recording CAN traffic`}),`
`,(0,n.jsxs)(r.p,{children:[`The recording controls are in the top bar, to the left of `,(0,n.jsx)(r.strong,{children:`Start capture`}),`.`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Connect a device. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/bridge-devices`,children:`Bridge devices`}),`. `,(0,n.jsx)(r.strong,{children:`Record`}),` stays unavailable until a device is connected.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Pick the file format in the format menu:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Format`}),(0,n.jsx)(r.th,{children:`File`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`ASC`}),(0,n.jsxs)(r.td,{children:[`Vector ASC text, `,(0,n.jsx)(r.code,{children:`.asc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`BLF`}),(0,n.jsxs)(r.td,{children:[`Vector binary logging format, `,(0,n.jsx)(r.code,{children:`.blf`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`candump`}),(0,n.jsxs)(r.td,{children:[`SocketCAN candump log, `,(0,n.jsx)(r.code,{children:`.log`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CSV`}),(0,n.jsxs)(r.td,{children:[`Spreadsheet, `,(0,n.jsx)(r.code,{children:`.csv`})]})]})]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Record`}),`. While it runs, the button becomes `,(0,n.jsx)(r.strong,{children:`Stop and save`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Stop and save`}),` to finish the file.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The recording takes every frame from the device stream, in order, including CAN FD frames. It does not depend on what the Trace shows. Frames that the device reports as lost are counted, and noted in the formats that can hold a note.`}),`
`,(0,n.jsx)(r.p,{children:`Where the file goes:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Bridge Web`}),` keeps the recording in memory, up to a size limit, and saves it as a download when you stop.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The Plotune Desktop Application`}),` writes the file to disk while it records.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A saved recording opens like any other log file. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/sources`,children:`Sources, files and decoders`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Exporting from panels`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Panel`}),(0,n.jsx)(r.th,{children:`Export`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Oscilloscope`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`More → Copy image`}),`, and `,(0,n.jsx)(r.strong,{children:`More → Download CSV`}),` of the signals in view`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Trace`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`More → Copy selected row`})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Terminal`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`More → Copy selection`}),` and `,(0,n.jsx)(r.strong,{children:`More → Export text`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Diagnostics`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`More → Copy transcript`})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Calibration`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:`More → Export DCM…`})})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`The Oscilloscope's CSV opens again as a source.`}),`
`,(0,n.jsx)(r.h2,{children:`Saving workspaces`}),`
`,(0,n.jsx)(r.p,{children:`A workspace holds your canvases, panels and their settings, the list of sources with their numbers, colours, offsets and decoders, and your calculations. It is saved as you work.`}),`
`,(0,n.jsxs)(r.p,{children:[`The data itself is not in the workspace. A file source keeps the file's name, and the file must be opened again after a restart. Right-click a closed file in Sources and choose `,(0,n.jsx)(r.strong,{children:`Locate…`}),` to point to it. In the desktop application, files are reopened from their paths.`]}),`
`,(0,n.jsx)(r.h3,{children:`The workspace menu`}),`
`,(0,n.jsx)(r.p,{children:`Open it with the button at the foot of the left rail.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Saved in this browser`}),` (Bridge Web) shows where the workspace lives. If saving fails, the menu says `,(0,n.jsx)(r.strong,{children:`Not saved`}),` instead.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Rename workspace…`}),`, `,(0,n.jsx)(r.strong,{children:`New workspace…`}),`, `,(0,n.jsx)(r.strong,{children:`Open workspace…`}),` and `,(0,n.jsx)(r.strong,{children:`Duplicate workspace…`}),` work on the workspaces you have.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Open workspace file…`}),` and `,(0,n.jsx)(r.strong,{children:`Save workspace as…`}),` read and write workspace files. Desktop application only.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Export or import…`}),` opens the export dialog.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`About Plotune Bridge`}),` shows information about the app.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`Export or import`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Export or import…`}),` moves a workspace between computers and browsers.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Copy`}),` puts the workspace JSON on the clipboard. `,(0,n.jsx)(r.strong,{children:`Download`}),` saves it as `,(0,n.jsx)(r.code,{children:`name.bridge-workspace.json`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`To import, paste the JSON, or use `,(0,n.jsx)(r.strong,{children:`Choose a file…`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`After importing, use `,(0,n.jsx)(r.strong,{children:`Locate…`}),` to link the DBC files that were on the other computer.`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};