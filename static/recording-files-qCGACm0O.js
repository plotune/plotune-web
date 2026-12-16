import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsxs)(r.p,{children:[`Recording files cuts an opened recording into smaller files, or saves one time range of it as a new file. It works on any recording that is open as a source, and on a log set (`,(0,n.jsx)(r.a,{href:`/docs/workspace/sources`,children:`Sources, files and decoders`}),`): a set is saved as one recording, so a range that spans two files of the set becomes one file. It is a `,(0,n.jsx)(r.strong,{children:`tool`}),`: a canvas that holds one full-size Recording files panel.`]}),`
`,(0,n.jsx)(r.h2,{children:`Opening Recording files`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`New canvas`}),` (the `,(0,n.jsx)(r.strong,{children:`+`}),` after the canvas tabs, or `,(0,n.jsx)(r.code,{children:`Alt+N`}),`), then `,(0,n.jsx)(r.strong,{children:`Recording files`}),` under `,(0,n.jsx)(r.strong,{children:`Tools`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Or in the command palette (`,(0,n.jsx)(r.code,{children:`Ctrl+K`}),`): `,(0,n.jsx)(r.strong,{children:`New tool: Recording files`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Open the recording first. With no recording open, the panel is empty.`}),`
`,(0,n.jsx)(r.h2,{children:`The time line`}),`
`,(0,n.jsx)(i,{name:`recording-files`,alt:`Recording files with a log set of three MF4 files open: the recording select, Split and Export range, PLTX and Same as input; the time line with one coloured bar per file and the range 09:12:00.0 to 09:19:30.0 (7:30) framed across the second and third file; VehicleSpeed drawn under it with the range shaded; From and To fields and Save.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Recording:`}),` the opened recordings and log sets, log sets first.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Split`}),` or `,(0,n.jsx)(r.strong,{children:`Export range.`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`PLTX`}),` or `,(0,n.jsx)(r.strong,{children:`Same as input`}),` (see Output format below).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The time line.`}),` One bar for a recording, one bar per file for a log set, placed at its start. The recording's first and last time are under its ends.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Signal:`}),` pick any signal of the recording to draw it under the time line, so you can see where to cut. It changes nothing in the files.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Times are shown as the file wrote them. A recording with no start time shows seconds.`}),`
`,(0,n.jsx)(r.h2,{children:`Export range`}),`
`,(0,n.jsxs)(r.p,{children:[`Drag on the time line to choose a range, or type it in `,(0,n.jsx)(r.strong,{children:`From`}),` and `,(0,n.jsx)(r.strong,{children:`To`}),`: a clock time (`,(0,n.jsx)(r.code,{children:`14:02:30`}),`, `,(0,n.jsx)(r.code,{children:`14:02:30.5`}),`) or seconds from the start (`,(0,n.jsx)(r.code,{children:`95.5`}),`). The fields take the value on `,(0,n.jsx)(r.code,{children:`Enter`}),` or when you leave them. The range and its length show above the drawn signal.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Save…`}),` writes every signal of the recording between From and To into one file.`]}),`
`,(0,n.jsx)(r.h2,{children:`Split`}),`
`,(0,n.jsx)(i,{name:`recording-files-split`,alt:`Split with Every set to 10 min: two cut lines on the time line and through VehicleSpeed, 3 pieces, and Save 3 files.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Click`}),` the time line to add a cut. Click a cut again to remove it.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Every`}),` cuts the whole recording into pieces of that many minutes.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Clear cuts`}),` removes all cuts.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Save N files…`}),` writes one file per piece.`]}),`
`,(0,n.jsx)(r.h2,{children:`Output format`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`PLTX`}),` is the default and works for every recording.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Same as input`}),` writes the format the recording came in. MF4 and PLTX recordings can be written as they came; for other recordings, and for a log set of mixed formats, only PLTX is offered. An MF4 output keeps the units and the value names (such as `,(0,n.jsx)(r.code,{children:`0 Off`}),`, `,(0,n.jsx)(r.code,{children:`1 Ready`}),`).`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A file name is the recording's name and the piece's first and last time, for example `,(0,n.jsx)(r.code,{children:`drive 09-12-00 to 09-19-30.pltx`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Saving`}),`
`,(0,n.jsxs)(r.p,{children:[`While the files are written, the panel bar shows the progress and `,(0,n.jsx)(r.strong,{children:`Cancel`}),` stops it; files already written stay. When it is done, a message says how many files were saved. In the desktop application the files go where you choose in the save dialog; in a web browser they are downloads.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};