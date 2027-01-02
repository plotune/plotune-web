import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsxs)(r.p,{children:[`Recording files cuts opened recordings into smaller files, or saves one time range of them as new files. It shows every opened file on its own lane, so you can see where each file sits in time and move a file that started at the wrong time. It is a `,(0,n.jsx)(r.strong,{children:`tool`}),`: a canvas that holds one full-size Recording files panel.`]}),`
`,(0,n.jsx)(r.h2,{children:`Opening Recording files`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`New canvas`}),` (the `,(0,n.jsx)(r.strong,{children:`+`}),` after the canvas tabs, or `,(0,n.jsx)(r.code,{children:`Alt+N`}),`), then `,(0,n.jsx)(r.strong,{children:`Recording files`}),` under `,(0,n.jsx)(r.strong,{children:`Tools`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Or in the command palette (`,(0,n.jsx)(r.code,{children:`Ctrl+K`}),`): `,(0,n.jsx)(r.strong,{children:`New tool: Recording files`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`With nothing open, the panel is one large `,(0,n.jsx)(r.strong,{children:`+`}),`: click it to open files. The `,(0,n.jsx)(r.strong,{children:`+`}),` in the panel bar opens more files later. Every format that opens as a source works: MF4, BLF, ASC, candump `,(0,n.jsx)(r.code,{children:`.log`}),`, CSV, MCAP and PLTX, and log sets (`,(0,n.jsx)(r.a,{href:`/docs/workspace/sources`,children:`Sources, files and decoders`}),`).`]}),`
`,(0,n.jsx)(r.h2,{children:`Lanes`}),`
`,(0,n.jsx)(i,{name:`recording-files`,alt:`Recording files with two CSV files on two lanes, the second shifted by 645.5 seconds, Vehicle speed drawn in each lane, and the range 733.7 s to 1,516.2 s framed across both lanes; From and To fields, PLTX and CSV, and Save.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`One lane per file`}),`, with its number and colour from Sources. The bar is where the file's data lies in time.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Offset`}),` at the right end of a lane: how far the file is moved from where it was placed.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Drag a bar`}),` sideways to move that file in time. The move is the same as the file's offset in its configuration window, so every panel shows the file at its new place.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Snap:`}),` when a dragged file comes within a few pixels of another file, its start snaps to that file's end (or its end to that file's start), so the two join end to end with no gap.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Drag a bar onto another lane`}),` to put both files on one lane, for example the parts of one long recording. Files on one lane never overlap: a file dropped on top of another moves to that file's nearest end. Drag a file below the last lane to give it a lane of its own again. This works the same for the files of a log set.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The ruler`}),` above the lanes shows clock time when the files state one, otherwise seconds.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Time`}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`Time`}),` button shows how the lanes are placed:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`File start:`}),` each file at the clock time its file states (the default when files state one).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`From 0:`}),` every file starts at 0.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Manual:`}),` shown once a file is moved by hand.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Clock signal:`}),` shown when a log set is placed by a clock signal in its window; move or re-place it there.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`File start`}),` or `,(0,n.jsx)(r.strong,{children:`From 0`}),` from the button to place all lanes again.`]}),`
`,(0,n.jsx)(r.h2,{children:`Signal`}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`Signal`}),` button under the lane names draws a reference signal in every lane, to line the files up by it and to see where to cut. It lists only the signals that every open file has, with the same name and unit (signals already in a panel come first); you can also drag such a signal from `,(0,n.jsx)(r.strong,{children:`Variables`}),` onto the lanes. Each lane draws its own file's values on one shared scale, so dragging a lane moves its drawing with it: drag until the shapes line up. In a narrow window the button sits next to `,(0,n.jsx)(r.strong,{children:`Time`}),`. It changes nothing in the files.`]}),`
`,(0,n.jsx)(r.h2,{children:`Range`}),`
`,(0,n.jsxs)(r.p,{children:[`Drag anywhere under or between the bars to choose a range; a press on a bar moves the file instead. Or type it in `,(0,n.jsx)(r.strong,{children:`From`}),` and `,(0,n.jsx)(r.strong,{children:`To`}),`: a clock time (`,(0,n.jsx)(r.code,{children:`14:02:30`}),`, `,(0,n.jsx)(r.code,{children:`14:02:30.5`}),`) or seconds (`,(0,n.jsx)(r.code,{children:`95.5`}),`). The fields take the value on `,(0,n.jsx)(r.code,{children:`Enter`}),` or when you leave them.`]}),`
`,(0,n.jsx)(r.h2,{children:`Split`}),`
`,(0,n.jsx)(i,{name:`recording-files-split`,alt:`Split with Every set to 10 min: cut lines through both lanes and their Vehicle speed drawings.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Click`}),` under or between the bars to add a cut. Click a cut again to remove it.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Every`}),` cuts the whole time line into pieces of that many minutes.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Output format`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`PLTX`}),` (the default) writes one file per piece with the signals of every lane, at the lanes' places in time, with their value names (such as 0 Off, 1 On) and the notes in that range. A CAN log needs a DBC for its signals: a log with none shows `,(0,n.jsx)(r.strong,{children:`Add DBC`}),` on its lane.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The input's own format`}),` (the second option, named after it, or `,(0,n.jsx)(r.strong,{children:`Original`}),` when the files differ) cuts each file as it is, record by record: nothing is decoded or rounded, and a CAN log needs no DBC. A piece that covers several files gives one file per lane, each in its own format; a PLTX file with signals and CAN frames has two lanes and gives one file. The cut file's start time is moved to its first kept record, so it opens at the right clock time.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A file name is the file's name and the piece's first and last time, for example `,(0,n.jsx)(r.code,{children:`drive 09-12-00 to 09-19-30.mf4`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Saving`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Save…`}),` writes the files. While they are written, the progress shows next to `,(0,n.jsx)(r.strong,{children:`Cancel`}),`, which stops it; files already written stay. In the desktop application the files go where you choose in the save dialog; in a web browser they are downloads.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};