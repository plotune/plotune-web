# CAN bus decoder in the browser: decode a CAN log with a DBC file

CAN / ECU Testing



CAN / ECU Testing  6 min read  Published 2026-12-13

A CAN log on its own is a list of identifiers and bytes: `0C8  C5 12 7E 2D 07 00 00 00`. A DBC file says what those bytes mean: which message `0x0C8` is, where each signal sits in it, and how to turn the raw bits into a value with a unit. A CAN bus decoder puts the two together. This guide does that in a browser tab with [Plotune Bridge Web](https://bridge.plotune.net/), on a sample log you can download, and shows how to check the result by hand.

 

Nothing is installed and nothing is uploaded: the log and the DBC are read by the page, in your browser.

 

[Open the sample log](https://bridge.plotune.net/?demo=can-log) [Sample log (ASC)](https://www.plotune.net/research/plotune-demo-drive.asc) [Sample DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

 

## What a CAN bus decoder does with a DBC file

 

A DBC file lists messages by identifier, and for each message its signals. One line of the sample DBC:

 

```
BO_ 200 EngineStatus: 8 ECU
SG_ EngineSpeed : 0|16@1+ (0.25,0) [0|16383.75] "rpm" VCU
```

 

Message 200 (`0x0C8`) is `EngineStatus`, 8 bytes long. `EngineSpeed` starts at bit 0, is 16 bits long, little-endian (`@1`, Intel byte order) and unsigned (`+`). Its physical value is the raw value times 0.25, plus 0, in rpm. A decoder applies that rule to every frame with that identifier. Here is the last `EngineStatus` frame of the sample log, `C5 12 7E 2D 07 00 00 00`, decoded by hand:

 

| Signal | Bits | Raw bytes | Raw value | Rule | Value |
| --- | --- | --- | --- | --- | --- |
| EngineSpeed | 0 to 15 | C5 12 | 0x12C5 = 4805 | × 0.25 | 1201.25 rpm |
| CoolantTemp | 16 to 23 | 7E | 126 | × 1 − 40 | 86 degC |
| ThrottlePosition | 24 to 31 | 2D | 45 | × 0.4 | 18 % |
| AliveCounter | 32 to 35 | 07 | 7 | × 1 | 7 |

 

Step 3 below shows Bridge Web giving the same four values for that frame.

 

To read or change a DBC file on its own, without a log, see [DBC viewer and editor, online and free](https://www.plotune.net/research/articles/dbc-viewer-and-editor-online). If you have a log but no DBC, see [how to draft a DBC file from a CAN log](https://www.plotune.net/research/articles/draft-dbc-from-can-log).

 

## Step 1: open the CAN log

 

To see the result first, [open the sample log](https://bridge.plotune.net/?demo=can-log): it is already decoded with the sample DBC, in a Trace and an Oscilloscope. The steps below do the same with a log of yours.

 

Open [bridge.plotune.net](https://bridge.plotune.net/). Choose  Add source  (the  +  on the left rail), then  Open file… , or press `Ctrl+O`, and pick the log. You can also drop the file anywhere on the page.

 

Bridge Web with the Add source menu open on the left rail: CAN interface, Serial port, Bridge device, Nexus Edge, Network, Extension, Open file (Ctrl+O), Open calibration image and Open log set.

 

The log becomes source `[1]`. A short message says  Opened [1] plotune-demo-drive  and offers  Configure . These formats open:

 

| Format | Extension | Written by |
| --- | --- | --- |
| Vector ASC | .asc | Vector CANalyzer and CANoe, python-can, many loggers |
| Vector BLF | .blf | Vector CANalyzer and CANoe, python-can |
| candump log | .log | SocketCAN candump -l on Linux |

 

CAN FD frames in ASC and BLF are read too. Large logs are read in parts as the panels need them, so a log does not have to fit in memory at once.

 

## Step 2: attach the DBC to the channel

 

Open  Sources  (the top icon on the rail), select the log and choose  Configure . On  Channels & decoders , press  Add…  and pick the `.dbc` file, then choose it on the channel's button. Instead of the window, you can also drop the `.dbc` file onto the channel row in the Sources drawer.

 

The configuration window of source [1] plotune-demo-drive on Channels and decoders: channel CAN1 with 6,900 frames and the decoder plotune-demo-drive.dbc with 4 messages, the Add button for DBC files, and the Messages filter All, Only and Except.

 

A channel can hold several DBCs. They are tried in order, and the first one that knows an identifier decodes it.  Messages  limits decoding to some messages, or leaves some out. Press  Done .

 

## Step 3: read the decoded messages in the Trace

 

Add a  Trace  panel from the tiles on the empty canvas. A new Trace starts with no channel turned on: press  Filter  (the funnel), then the channel chip  [1] CAN1 . Every frame now shows its message name.

 

By ID  shows one row per identifier with its count, its cycle time and the last data. Press a row's chevron, or double-click it, to see its decoded signals.

 

The Trace in the By ID view: EngineStatus, VehicleDynamics, BrakeStatus and Transmission with their counts and cycle times. EngineStatus is expanded: last data C5 12 7E 2D 07, EngineSpeed 1201.25 rpm, CoolantTemp 86 degC, ThrottlePosition 18 %, AliveCounter 7.

 

The values are the ones worked out by hand above. The rate and cycle line is a quick check of the log itself: `EngineStatus` arrives every 20.0 ms, with no gaps.

 

## Step 4: plot the signals

 

Add an  Oscilloscope  panel and press  + Signals . The  Variables  drawer lists every decoded signal, grouped by message. Search for a signal and drag it onto the plot. To give a signal its own strip, right-click it and choose  New strip . Signals with two states or a value table, such as `BrakePedal` and `GearSelector`, go to the state bars below the strips by themselves.

 

The Oscilloscope with three strips over the 60 s sample drive: VehicleSpeed rising to 90 km/h and braking to 30 km/h, EngineSpeed between 800 and 1500 rpm with gear shifts, and BrakePressure peaking near 22 bar. State bars below show BrakePedal Released and Pressed, and GearSelector P, N and D.

 

From here the [Oscilloscope documentation](https://www.plotune.net/docs/workspace/oscilloscope) covers cursors, zoom and export.

 

## The sample log and DBC

 

The sample is a 60 second drive of an invented vehicle: idle, accelerate to 90 km/h, cruise with a lane change, brake to 30 km/h. It has four messages on one channel (`EngineStatus` and `VehicleDynamics` every 20 ms, `BrakeStatus` every 100 ms, `Transmission` every 200 ms), 6,900 frames in all, with signed and unsigned signals, scaling, offsets and two value tables.

 

The data is generated by a script, not recorded from a vehicle, and is released under CC0 1.0: use it for anything. The same frames come in two formats, and the decoded values were checked against the open-source Python library cantools.

 

[Log, Vector ASC](https://www.plotune.net/research/plotune-demo-drive.asc) [Log, candump](https://www.plotune.net/research/plotune-demo-drive.log) [DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

 

## Coming from another CAN tool

 

Many people looking for a CAN bus decoder already know a desktop tool: SavvyCAN, BUSMASTER, PCAN-View, Vector CANalyzer. Those tools also capture from hardware. Bridge Web covers the reading part in a browser tab: open a recorded log, apply a DBC, look at messages and plot signals, on a machine where nothing can be installed.

 

Two limits to know before you start. Logs in other formats, such as PCAN-View `.trc` files, do not open yet; convert them to ASC, BLF or candump first. And logs of several gigabytes are too large for a browser tab: the Plotune desktop application opens them in the same workspace.

 

## In Bridge Web

 

Everything above runs in [Bridge Web](https://bridge.plotune.net/), free and without an account. The same workspace connects to Plotune Bridge devices for live capture and sending, and to Diagnostics and Calibration panels; the [workspace documentation](https://www.plotune.net/docs/workspace/sources) describes each part.

 

[Open the sample log](https://bridge.plotune.net/?demo=can-log) [Sample log (ASC)](https://www.plotune.net/research/plotune-demo-drive.asc) [Sample DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

Source: https://www.plotune.net/research/articles/decode-can-log-with-dbc
