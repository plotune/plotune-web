import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What a serial decoder does`}),`
`,(0,n.jsxs)(r.p,{children:[`A serial decoder turns the bytes of a serial source into signals. Serial sources are Bridge Serial devices, serial ports of the computer, and TCP and UDP sources. Without a decoder, their bytes show only in the `,(0,n.jsx)(r.a,{href:`/docs/workspace/terminal`,children:`Terminal`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Decoders are kept in the workspace, up to 32. One decoder can serve several ports. Each port uses at most one decoder.`}),`
`,(0,n.jsx)(r.p,{children:`The decoded fields appear in the Variables drawer under the source, and the Terminal shows each decoded frame as one mark with its fields.`}),`
`,(0,n.jsx)(r.h2,{children:`Opening the editor`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Serial decoders…`}),` in the command palette opens the workspace's decoders.`]}),`
`,(0,n.jsxs)(r.li,{children:[`The `,(0,n.jsx)(r.strong,{children:`Decoder`}),` tab of a serial source's configuration window opens the decoder of that port. A new decoder made there is bound to the port.`]}),`
`]}),`
`,(0,n.jsx)(i,{name:`serial-decoder`,alt:`The Serial decoders window with a Line text decoder named logger-cols: line end \\n, format Columns with a comma separator, prefix LOG and time from column 1. Four fields t, rpm, temp and thr show their column, scale, unit and decoded value, below a preview of five captured lines, two of them rejected.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Decoder menu:`}),` `,(0,n.jsx)(r.strong,{children:`New`}),`, `,(0,n.jsx)(r.strong,{children:`Duplicate`}),`, `,(0,n.jsx)(r.strong,{children:`Import…`}),`, `,(0,n.jsx)(r.strong,{children:`Export…`}),` and `,(0,n.jsx)(r.strong,{children:`Delete…`}),`. Delete offers `,(0,n.jsx)(r.strong,{children:`Undo`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Name`}),` of the decoder.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Kind:`}),` `,(0,n.jsx)(r.strong,{children:`Line text`}),`, `,(0,n.jsx)(r.strong,{children:`Fixed binary`}),`, `,(0,n.jsx)(r.strong,{children:`NMEA`}),`, `,(0,n.jsx)(r.strong,{children:`Modbus RTU`}),`, `,(0,n.jsx)(r.strong,{children:`SCPI`}),` or `,(0,n.jsx)(r.strong,{children:`JSON`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Counters`}),` of the preview: frames or lines decoded, rejected and skipped.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Open capture…`}),` loads a file of recorded bytes to try the decoder on. `,(0,n.jsx)(r.strong,{children:`Pause preview`}),` stops the live bytes from changing the preview.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Fields:`}),` one row per signal, with the decoded value of the last frame.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Every change applies at once. Export writes the decoder as a JSON file, and Import reads one.`}),`
`,(0,n.jsx)(r.h2,{children:`Line text`}),`
`,(0,n.jsx)(r.p,{children:`For devices that print one line of text per sample.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Line end:`}),` LF, CRLF or CR.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Format: Columns`}),` splits a line at the `,(0,n.jsx)(r.strong,{children:`Separator`}),`, for example `,(0,n.jsx)(r.code,{children:`,`}),` or a tab. Each field names the number of the column it reads; 1 is the first column.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Format: key=value`}),` reads lines such as `,(0,n.jsx)(r.code,{children:`temp=21.5 rpm=830`}),`. Each field names the key it reads.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Prefix:`}),` only lines that start with this text are decoded. Leave it empty to decode every line.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Time:`}),` `,(0,n.jsx)(r.strong,{children:`Arrival`}),` uses the time the line arrived. `,(0,n.jsx)(r.strong,{children:`Field`}),` takes the time from a field of the line, in seconds after its scale and offset.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Fixed binary`}),`
`,(0,n.jsx)(r.p,{children:`For devices that send binary frames.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Framing: Sync`}),` finds each frame by its sync bytes, written in hex, for example `,(0,n.jsx)(r.code,{children:`AA 55`}),`. `,(0,n.jsx)(r.strong,{children:`COBS`}),` frames end with a zero byte.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Length: Fixed`}),` gives every frame the same number of bytes. `,(0,n.jsx)(r.strong,{children:`Field`}),` reads the length from a field of the frame. The length is the whole frame, sync bytes and checksum included.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Checksum:`}),` None, sum8, xor8, CRC-8, CRC-16/CCITT, CRC-16/Modbus or CRC-32, with the first and last byte it covers and the byte where it sits. A frame with a wrong checksum is rejected.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Time:`}),` `,(0,n.jsx)(r.strong,{children:`Arrival`}),`, or `,(0,n.jsx)(r.strong,{children:`Field`}),` for a time field in the frame.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Each field has an `,(0,n.jsx)(r.strong,{children:`Offset`}),` in bytes, a `,(0,n.jsx)(r.strong,{children:`Type`}),` (`,(0,n.jsx)(r.code,{children:`u8`}),`, `,(0,n.jsx)(r.code,{children:`i8`}),`, `,(0,n.jsx)(r.code,{children:`u16`}),`, `,(0,n.jsx)(r.code,{children:`i16`}),`, `,(0,n.jsx)(r.code,{children:`u32`}),`, `,(0,n.jsx)(r.code,{children:`i32`}),`, `,(0,n.jsx)(r.code,{children:`f32`}),`, `,(0,n.jsx)(r.code,{children:`f64`}),`, or `,(0,n.jsx)(r.code,{children:`bits`}),` for single bits), an `,(0,n.jsx)(r.strong,{children:`Order`}),` (`,(0,n.jsx)(r.strong,{children:`LE`}),` or `,(0,n.jsx)(r.strong,{children:`BE`}),`), and a `,(0,n.jsx)(r.strong,{children:`Scale`}),` and `,(0,n.jsx)(r.strong,{children:`Add`}),`: the value is the raw number times the scale, plus the add. `,(0,n.jsx)(r.code,{children:`bits`}),` fields count bits from the least significant bit of the frame's first byte.`]}),`
`,(0,n.jsx)(r.h2,{children:`NMEA`}),`
`,(0,n.jsxs)(r.p,{children:[`For GNSS receivers that send NMEA 0183 sentences such as `,(0,n.jsx)(r.code,{children:`$GPGGA`}),`, `,(0,n.jsx)(r.code,{children:`$GNRMC`}),` and `,(0,n.jsx)(r.code,{children:`$GPVTG`}),`. There are no fields to set: the decoder gives `,(0,n.jsx)(r.code,{children:`lat`}),`, `,(0,n.jsx)(r.code,{children:`lon`}),`, `,(0,n.jsx)(r.code,{children:`altitude`}),`, `,(0,n.jsx)(r.code,{children:`fix_quality`}),`, `,(0,n.jsx)(r.code,{children:`satellites`}),`, `,(0,n.jsx)(r.code,{children:`hdop`}),`, `,(0,n.jsx)(r.code,{children:`speed`}),`, `,(0,n.jsx)(r.code,{children:`course`}),`, `,(0,n.jsx)(r.code,{children:`status`}),` and `,(0,n.jsx)(r.code,{children:`speed_kmh`}),`. A sentence with a wrong checksum is counted and left out. The time is the arrival time.`]}),`
`,(0,n.jsxs)(r.p,{children:[`The `,(0,n.jsx)(r.code,{children:`lat`}),` and `,(0,n.jsx)(r.code,{children:`lon`}),` signals can go straight into a `,(0,n.jsx)(r.a,{href:`/docs/workspace/map`,children:`Map`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Modbus RTU`}),`
`,(0,n.jsx)(r.p,{children:`For instruments that answer Modbus RTU requests. The decoder asks; the device answers. It needs a source that can send.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Interval:`}),` how often every field is read, in ms.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Timeout:`}),` how long to wait for an answer, in ms.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Each field reads one value: the `,(0,n.jsx)(r.strong,{children:`Unit ID`}),` of the device (1 to 247), the `,(0,n.jsx)(r.strong,{children:`Table`}),` (`,(0,n.jsx)(r.strong,{children:`Holding`}),` or `,(0,n.jsx)(r.strong,{children:`Input`}),` registers), the register `,(0,n.jsx)(r.strong,{children:`Address`}),`, the `,(0,n.jsx)(r.strong,{children:`Type`}),` (`,(0,n.jsx)(r.code,{children:`u16`}),`, `,(0,n.jsx)(r.code,{children:`i16`}),`, `,(0,n.jsx)(r.code,{children:`u32`}),`, `,(0,n.jsx)(r.code,{children:`i32`}),` or `,(0,n.jsx)(r.code,{children:`f32`}),`), the word `,(0,n.jsx)(r.strong,{children:`Order`}),` of 32-bit values, and the `,(0,n.jsx)(r.strong,{children:`Scale`}),` and `,(0,n.jsx)(r.strong,{children:`Add`}),`. The decoder only reads: it never writes a register.`]}),`
`,(0,n.jsx)(r.h2,{children:`SCPI`}),`
`,(0,n.jsx)(r.p,{children:`For instruments that answer text queries, such as power supplies and multimeters. It needs a source that can send.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Interval`}),` and `,(0,n.jsx)(r.strong,{children:`Timeout`}),`, as for Modbus RTU.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Line end:`}),` LF, CRLF or CR.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Each field sends a `,(0,n.jsx)(r.strong,{children:`Query`}),`, for example `,(0,n.jsx)(r.code,{children:`MEAS:VOLT?`}),`, and reads the answer. When an answer holds several values separated by commas, `,(0,n.jsx)(r.strong,{children:`Index`}),` picks one: 1 is the first number of the answer. `,(0,n.jsx)(r.strong,{children:`Scale`}),` and `,(0,n.jsx)(r.strong,{children:`Add`}),` apply as above.`]}),`
`,(0,n.jsx)(r.h2,{children:`JSON`}),`
`,(0,n.jsxs)(r.p,{children:[`For devices that send one JSON object per line. There are no fields to set: every number and every `,(0,n.jsx)(r.code,{children:`true`}),` or `,(0,n.jsx)(r.code,{children:`false`}),` in a line becomes a signal, named by its path, as for `,(0,n.jsx)(r.a,{href:`/docs/workspace/live-sources`,children:`network sources`}),`. `,(0,n.jsx)(r.strong,{children:`Time`}),` is `,(0,n.jsx)(r.strong,{children:`Arrival`}),`, or `,(0,n.jsx)(r.strong,{children:`Field`}),` with the path and unit of a time value in the line.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};