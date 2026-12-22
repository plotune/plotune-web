# Diagnostics

UDS requests to an ECU: sessions, security access, fault memory and identifiers.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

Diagnostics sends UDS requests to an ECU over CAN (ISO-TP) and shows the answers. It has three views:

 

- Console:  a transcript of requests and responses, quick actions, a command line and saved procedures.
 
- Faults:  the fault memory (DTCs) with their status bits, snapshot and extended data.
 
- Identifiers:  data identifiers (DIDs) to read, poll and write.

 

The panel shows bytes with three kinds of names next to them: standard names from ISO 14229 (services, sub-functions, negative response codes, DTC status bits), names you supply in your own DID and DTC tables, and transport facts such as timeouts. It does not guess the meaning of payloads.

 

## Setting up an ECU

 

ECUs belong to a source. Set them up on the  Diagnostics  tab of the device's configuration window, or with the gear ( ECU setup ) in the panel. For each ECU: name, channel, addressing (normal 11-bit, normal fixed 29-bit, 29-bit), request and response IDs, functional ID, padding, block size, STmin, P2 and P2*, tester present and the seed-and-key method.

 

The  ECU chip  in the title row picks the ECU this panel talks to. It lists the ECUs of all sources, grouped by source number.

 

## The title row and status strip

 

- ECU chip  and  ECU setup .
 
- Console ,  Faults  and  Identifiers .
 
- Stop all , only while something runs (tester present, polling, a procedure).
 
- More:   Copy transcript ,  Clear transcript ,  DID and DTC tables ,  Key function .

 

Below it, the status strip shows  Session  and  Security  as this panel requested them and the ECU acknowledged them, and the  Tester present  switch with its period.

 

## Console

 

- Quick actions:   Default ,  Extended  and  Programming  session,  ECU reset ,  Read DTCs ,  Clear DTCs ,  Read DID ,  Security ,  DID table  and  DTC table .
 
- Command line:  type the request in hex (`22 F1 90`) or by service name, with completion, and press  Send .
 
- Transcript:  Time, Δt, Request, Response and Description. Pending responses (`0x78`) are folded into one line.
 
- Procedures:  saved sequences of steps: Request, Expect bytes, Wait, Key from seed, Read and store, Tester present on or off, Run procedure. Each step has an expected answer, a timeout and what to do on failure. Procedures are saved with the workspace and can be exported to a file.

 

From a transcript line,  Show in Trace  opens the Trace's ISO-TP view at that message. With several Traces on the canvas you choose one; with none, you can add one for that channel.

 

## Faults

 

Read the fault memory with a status mask (service `19 02`). Each DTC shows its code, hex value, status byte and set status bits. The description comes from your DTC table. Expand a DTC for its snapshot record (`19 04`) and extended data records (`19 06`).  Clear DTCs  needs a second press.

 

## Identifiers

 

Each row is a DID with its name, raw bytes, value, unit and format from your DID table. Read one or all, poll at a rate, and write writable DIDs. A polled DID with a numeric format can be dragged onto an Oscilloscope.

 

Import DID and DTC names from a CSV file in  More → DID and DTC tables .

 

## Security access

 

Security access needs a key computed from the seed the ECU sends:

 

- a  key function  in JavaScript, set in  More → Key function , runs in an isolated sandbox with no network access;
 
- you can always type the key by hand;
 
- the Plotune Desktop Application can also use a native seed-and-key library.

 

The key function's text is not stored in the workspace; only the mode and the file name are.

 

## Safety

 

- Services that write, erase or reset are marked with a small  ◆ . Press the same control a second time within 4 seconds to send them. A typed command needs `Enter` twice.
 
- Tester present, DID polling and running procedures count as sending: the top bar shows  ↑ n sending , and  Stop all  (`Ctrl+.`) stops them.
 
- Flashing services (`34`, `36`, `37`) are refused.

Source: https://www.plotune.net/docs/workspace/diagnostics
