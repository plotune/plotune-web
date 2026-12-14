# Serial decoders

Turning serial, TCP and UDP bytes into signals: line text, fixed binary frames, NMEA, Modbus RTU, SCPI and JSON.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What a serial decoder does

 

A serial decoder turns the bytes of a serial source into signals. Serial sources are Bridge Serial devices, serial ports of the computer, and TCP and UDP sources. Without a decoder, their bytes show only in the [Terminal](https://www.plotune.net/docs/workspace/terminal).

 

Decoders are kept in the workspace, up to 32. One decoder can serve several ports. Each port uses at most one decoder.

 

The decoded fields appear in the Variables drawer under the source, and the Terminal shows each decoded frame as one mark with its fields.

 

## Opening the editor

 

- Serial decoders…  in the command palette opens the workspace's decoders.
 
- The  Decoder  tab of a serial source's configuration window opens the decoder of that port. A new decoder made there is bound to the port.

 

The Serial decoders window with a Line text decoder named logger-cols: line end \n, format Columns with a comma separator, prefix LOG and time from column 1. Four fields t, rpm, temp and thr show their column, scale, unit and decoded value, below a preview of five captured lines, two of them rejected.

 

- Decoder menu:   New ,  Duplicate ,  Import… ,  Export…  and  Delete… . Delete offers  Undo .
 
- Name  of the decoder.
 
- Kind:   Line text ,  Fixed binary ,  NMEA ,  Modbus RTU ,  SCPI  or  JSON .
 
- Counters  of the preview: frames or lines decoded, rejected and skipped.
 
- Open capture…  loads a file of recorded bytes to try the decoder on.  Pause preview  stops the live bytes from changing the preview.
 
- Fields:  one row per signal, with the decoded value of the last frame.

 

Every change applies at once. Export writes the decoder as a JSON file, and Import reads one.

 

## Line text

 

For devices that print one line of text per sample.

 

- Line end:  LF, CRLF or CR.
 
- Format: Columns  splits a line at the  Separator , for example `,` or a tab. Each field names the number of the column it reads; 1 is the first column.
 
- Format: key=value  reads lines such as `temp=21.5 rpm=830`. Each field names the key it reads.
 
- Prefix:  only lines that start with this text are decoded. Leave it empty to decode every line.
 
- Time:   Arrival  uses the time the line arrived.  Field  takes the time from a field of the line, in seconds after its scale and offset.

 

## Fixed binary

 

For devices that send binary frames.

 

- Framing: Sync  finds each frame by its sync bytes, written in hex, for example `AA 55`.  COBS  frames end with a zero byte.
 
- Length: Fixed  gives every frame the same number of bytes.  Field  reads the length from a field of the frame. The length is the whole frame, sync bytes and checksum included.
 
- Checksum:  None, sum8, xor8, CRC-8, CRC-16/CCITT, CRC-16/Modbus or CRC-32, with the first and last byte it covers and the byte where it sits. A frame with a wrong checksum is rejected.
 
- Time:   Arrival , or  Field  for a time field in the frame.

 

Each field has an  Offset  in bytes, a  Type  (`u8`, `i8`, `u16`, `i16`, `u32`, `i32`, `f32`, `f64`, or `bits` for single bits), an  Order  ( LE  or  BE ), and a  Scale  and  Add : the value is the raw number times the scale, plus the add. `bits` fields count bits from the least significant bit of the frame's first byte.

 

## NMEA

 

For GNSS receivers that send NMEA 0183 sentences such as `$GPGGA`, `$GNRMC` and `$GPVTG`. There are no fields to set: the decoder gives `lat`, `lon`, `altitude`, `fix_quality`, `satellites`, `hdop`, `speed`, `course`, `status` and `speed_kmh`. A sentence with a wrong checksum is counted and left out. The time is the arrival time.

 

The `lat` and `lon` signals can go straight into a [Map](https://www.plotune.net/docs/workspace/map).

 

## Modbus RTU

 

For instruments that answer Modbus RTU requests. The decoder asks; the device answers. It needs a source that can send.

 

- Interval:  how often every field is read, in ms.
 
- Timeout:  how long to wait for an answer, in ms.

 

Each field reads one value: the  Unit ID  of the device (1 to 247), the  Table  ( Holding  or  Input  registers), the register  Address , the  Type  (`u16`, `i16`, `u32`, `i32` or `f32`), the word  Order  of 32-bit values, and the  Scale  and  Add . The decoder only reads: it never writes a register.

 

## SCPI

 

For instruments that answer text queries, such as power supplies and multimeters. It needs a source that can send.

 

- Interval  and  Timeout , as for Modbus RTU.
 
- Line end:  LF, CRLF or CR.

 

Each field sends a  Query , for example `MEAS:VOLT?`, and reads the answer. When an answer holds several values separated by commas,  Index  picks one: 1 is the first number of the answer.  Scale  and  Add  apply as above.

 

## JSON

 

For devices that send one JSON object per line. There are no fields to set: every number and every `true` or `false` in a line becomes a signal, named by its path, as for [network sources](https://www.plotune.net/docs/workspace/live-sources).  Time  is  Arrival , or  Field  with the path and unit of a time value in the line.

Source: https://www.plotune.net/docs/workspace/serial-decoders
