import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsx)(r.p,{children:`Diagnostics sends UDS requests to an ECU over CAN (ISO-TP) and shows the answers. It has three views:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Console:`}),` a transcript of requests and responses, quick actions, a command line and saved procedures.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Faults:`}),` the fault memory (DTCs) with their status bits, snapshot and extended data.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Identifiers:`}),` data identifiers (DIDs) to read, poll and write.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The panel shows bytes with three kinds of names next to them: standard names from ISO 14229 (services, sub-functions, negative response codes, DTC status bits), names you supply in your own DID and DTC tables, and transport facts such as timeouts. It does not guess the meaning of payloads.`}),`
`,(0,n.jsx)(r.h2,{children:`Setting up an ECU`}),`
`,(0,n.jsxs)(r.p,{children:[`ECUs belong to a source. Set them up on the `,(0,n.jsx)(r.strong,{children:`Diagnostics`}),` tab of the device's configuration window, or with the gear (`,(0,n.jsx)(r.strong,{children:`ECU setup`}),`) in the panel. For each ECU: name, channel, addressing (normal 11-bit, normal fixed 29-bit, 29-bit), request and response IDs, functional ID, padding, block size, STmin, P2 and P2*, tester present and the seed-and-key method.`]}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.strong,{children:`ECU chip`}),` in the title row picks the ECU this panel talks to. It lists the ECUs of all sources, grouped by source number.`]}),`
`,(0,n.jsx)(r.h2,{children:`The title row and status strip`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`ECU chip`}),` and `,(0,n.jsx)(r.strong,{children:`ECU setup`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Console`}),`, `,(0,n.jsx)(r.strong,{children:`Faults`}),` and `,(0,n.jsx)(r.strong,{children:`Identifiers`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Stop all`}),`, only while something runs (tester present, polling, a procedure).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`More:`}),` `,(0,n.jsx)(r.strong,{children:`Copy transcript`}),`, `,(0,n.jsx)(r.strong,{children:`Clear transcript`}),`, `,(0,n.jsx)(r.strong,{children:`DID and DTC tables`}),`, `,(0,n.jsx)(r.strong,{children:`Key function`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Below it, the status strip shows `,(0,n.jsx)(r.strong,{children:`Session`}),` and `,(0,n.jsx)(r.strong,{children:`Security`}),` as this panel requested them and the ECU acknowledged them, and the `,(0,n.jsx)(r.strong,{children:`Tester present`}),` switch with its period.`]}),`
`,(0,n.jsx)(r.h2,{children:`Console`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Quick actions:`}),` `,(0,n.jsx)(r.strong,{children:`Default`}),`, `,(0,n.jsx)(r.strong,{children:`Extended`}),` and `,(0,n.jsx)(r.strong,{children:`Programming`}),` session, `,(0,n.jsx)(r.strong,{children:`ECU reset`}),`, `,(0,n.jsx)(r.strong,{children:`Read DTCs`}),`, `,(0,n.jsx)(r.strong,{children:`Clear DTCs`}),`, `,(0,n.jsx)(r.strong,{children:`Read DID`}),`, `,(0,n.jsx)(r.strong,{children:`Security`}),`, `,(0,n.jsx)(r.strong,{children:`DID table`}),` and `,(0,n.jsx)(r.strong,{children:`DTC table`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Command line:`}),` type the request in hex (`,(0,n.jsx)(r.code,{children:`22 F1 90`}),`) or by service name, with completion, and press `,(0,n.jsx)(r.strong,{children:`Send`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Transcript:`}),` Time, Δt, Request, Response and Description. Pending responses (`,(0,n.jsx)(r.code,{children:`0x78`}),`) are folded into one line.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Procedures:`}),` saved sequences of steps: Request, Expect bytes, Wait, Key from seed, Read and store, Tester present on or off, Run procedure. Each step has an expected answer, a timeout and what to do on failure. Procedures are saved with the workspace and can be exported to a file.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`From a transcript line, `,(0,n.jsx)(r.strong,{children:`Show in Trace`}),` opens the Trace's ISO-TP view at that message. With several Traces on the canvas you choose one; with none, you can add one for that channel.`]}),`
`,(0,n.jsx)(r.h2,{children:`Faults`}),`
`,(0,n.jsxs)(r.p,{children:[`Read the fault memory with a status mask (service `,(0,n.jsx)(r.code,{children:`19 02`}),`). Each DTC shows its code, hex value, status byte and set status bits. The description comes from your DTC table. Expand a DTC for its snapshot record (`,(0,n.jsx)(r.code,{children:`19 04`}),`) and extended data records (`,(0,n.jsx)(r.code,{children:`19 06`}),`). `,(0,n.jsx)(r.strong,{children:`Clear DTCs`}),` needs a second press.`]}),`
`,(0,n.jsx)(r.h2,{children:`Identifiers`}),`
`,(0,n.jsx)(r.p,{children:`Each row is a DID with its name, raw bytes, value, unit and format from your DID table. Read one or all, poll at a rate, and write writable DIDs. A polled DID with a numeric format can be dragged onto an Oscilloscope.`}),`
`,(0,n.jsxs)(r.p,{children:[`Import DID and DTC names from a CSV file in `,(0,n.jsx)(r.strong,{children:`More → DID and DTC tables`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Security access`}),`
`,(0,n.jsx)(r.p,{children:`Security access needs a key computed from the seed the ECU sends:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`a `,(0,n.jsx)(r.strong,{children:`key function`}),` in JavaScript, set in `,(0,n.jsx)(r.strong,{children:`More → Key function`}),`, runs in an isolated sandbox with no network access;`]}),`
`,(0,n.jsx)(r.li,{children:`you can always type the key by hand;`}),`
`,(0,n.jsx)(r.li,{children:`the Plotune Desktop Application can also use a native seed-and-key library.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The key function's text is not stored in the workspace; only the mode and the file name are.`}),`
`,(0,n.jsx)(r.h2,{children:`Safety`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Services that write, erase or reset are marked with a small `,(0,n.jsx)(r.strong,{children:`◆`}),`. Press the same control a second time within 4 seconds to send them. A typed command needs `,(0,n.jsx)(r.code,{children:`Enter`}),` twice.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Tester present, DID polling and running procedures count as sending: the top bar shows `,(0,n.jsx)(r.strong,{children:`↑ n sending`}),`, and `,(0,n.jsx)(r.strong,{children:`Stop all`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+.`}),`) stops them.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Flashing services (`,(0,n.jsx)(r.code,{children:`34`}),`, `,(0,n.jsx)(r.code,{children:`36`}),`, `,(0,n.jsx)(r.code,{children:`37`}),`) are refused.`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};