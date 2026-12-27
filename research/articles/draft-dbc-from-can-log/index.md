# CAN bus reverse engineering: draft a DBC file from a CAN log

CAN / ECU Testing



CAN / ECU Testing  8 min read  Published 2026-12-27

A CAN log without a DBC file is a list of numbers. Finding out what they mean by hand is slow: you watch bytes change, guess where a signal starts, and try again. Part of that work follows rules, so a program can do it. A counter goes up by one with every frame. A checksum can be recalculated. The low bits of a measured value change more often than the high ones.

 

This guide drafts a DBC from a CAN log in [Plotune Bridge Web](https://bridge.plotune.net/), compares the draft with the real DBC of the same log, and corrects a signal. It also says how often such a draft is wrong. The log stays on your computer, and no AI service is called.

 

[Open Bridge Web](https://bridge.plotune.net/) [Sample log (ASC)](https://www.plotune.net/research/plotune-demo-drive.asc)

 

## What a log can tell you, and what it cannot

 

| In the frames | Not in the frames |
| --- | --- |
| Which identifiers are sent, how long and how often | The names of messages and signals |
| Where one signal ends and the next begins, as a good guess | Factor, offset and unit |
| Counters and checksums | What a value means, such as 3 = Drive |
| Byte order and sign, as a good guess | Signals that never changed in the recording |

 

The right column is your part. It needs knowledge of the vehicle or machine: what happened, and when.

 

## Step 1: record something worth analysing

 

The method sees only bits that change. If the car stands still, the speed is a row of zeros and no signal is found there. Before you record, write down what you will do: start, turn the steering wheel to both ends, brake, change gear, open a door. Do one thing at a time and note the time.

 

You can use the sample log for now. It is a 60 second drive of an invented vehicle with 6,900 frames, and its real DBC is known, so we can check the result.

 

## Step 2: draft the DBC

 

Open [bridge.plotune.net](https://bridge.plotune.net/) and drop the log on the page. ASC, BLF, candump and other [log formats](https://www.plotune.net/docs/workspace/sources) open. Then open  Sources  (the top icon on the left), unfold the log and its channel, and choose  Draft DBC  on the row  No decoder .

 

The Sources drawer with plotune-demo-drive, channel CAN1 with 6,900 frames, and below it No decoder with the button Draft DBC.

 

A log of a few minutes takes about a second. The draft opens in the DBC Editor and decodes the log at once.

 

The DBC Editor with plotune-demo-drive-draft.dbc, 4 messages and 11 signals, not saved. Message 0x0C8 has Signal_0 with 13 bits, Signal_16 with 5, Signal_24 with 8 and Counter with 4. The comment of Signal_0 is Draft, likely.

 

Every signal is named after its start bit and marked  likely  or  unsure  in its comment. Counters and checksums are named as such.

 

## Step 3: compare it with the real DBC

 

With your own log you cannot do this step. Here we can, and it shows what to expect. These are all 11 signals of the sample:

 

| Message | Real signal | Real bits | Drafted bits | Draft says |
| --- | --- | --- | --- | --- |
| 0x0C8 | EngineSpeed | 0, 16 long | 0, 13 long | likely |
| 0x0C8 | CoolantTemp | 16, 8 long | 16, 5 long | likely |
| 0x0C8 | ThrottlePosition | 24, 8 long | 24, 8 long | likely |
| 0x0C8 | AliveCounter | 32, 4 long | 32, 4 long | likely, counts 0 to 15 |
| 0x1F4 | VehicleSpeed | 0, 16 long | 0, 14 long | likely |
| 0x1F4 | SteeringAngle | 16, 16 long, signed | 16, 16 long, signed | unsure |
| 0x1F4 | LongitudinalAccel | 32, 16 long, signed | 32, 16 long, signed | likely |
| 0x2BC | BrakePedal | 0, 1 long | 0, 1 long | likely |
| 0x2BC | BrakePressure | 8, 12 long | 8, 8 long | likely |
| 0x3E8 | GearSelector | 0, 4 long | 0, 2 long | unsure |
| 0x3E8 | CurrentGear | 4, 4 long | 4, 3 long | likely |

 

Every signal starts at the right bit. Six are too short, all for the same reason: their highest bits never changed. The engine never went fast enough to use bits 13 to 15, so nothing in the log says that they belong to the engine speed.

 

This is an easy log: made by a script, clean and small. A real car is harder. More on that [below](https://www.plotune.net/research/articles/draft-dbc-from-can-log/#how-good-is-a-draft).

 

## Step 4: plot the signals and recognise them

 

Shape is the best clue to meaning. Go back to  Canvas 1 , open  Variables  (the second icon on the left) and double-click a signal to plot it. Here are `Signal_0` of message `0x0C8` and `Signal_0` of message `0x1F4`:

 

An Oscilloscope with two drafted signals. One rises smoothly, stays level and falls. The other jumps from zero to a steady level, then rises and drops back several times while the first one climbs, and again while it falls.

 

One rises smoothly, holds and falls. The other jumps up at the start, then climbs and drops back several times while the first one rises. That is a vehicle speed, and an engine speed with gear changes.

 

## Step 5: correct the draft

 

Back in the DBC Editor, give the signal its name, its full length and its scaling. The factor comes from a value you know. In this log the engine idles at about 800 rpm and the raw value there is about 3,200, so the factor is 0.25.

 

The same message after the correction: the signal is named EngineSpeed, starts at bit 0, is 16 bits long, with factor 0.25 and unit rpm.

 

The three bits above the signal are free in the layout, and signals often fill whole bytes, so 16 bits is a fair choice. Drag the end of the bar or type the length.

 

Save  (`Ctrl+S`) writes the DBC. To decode the log with the corrected file, choose  Replace  on the draft in Sources and pick the saved file. The [DBC viewer and editor guide](https://www.plotune.net/research/articles/dbc-viewer-and-editor-online) shows the editor step by step.

 

## How good is a draft?

 

We measured it on public recordings of 14 cars of six makes that the method had not seen, against the community DBCs of the opendbc project. A signal counts as right only if it has exactly the right bits. Bits that never changed are left out of the count, and so are multiplexed messages.

 

| Recording of each car | Score of the draft (F1) | Our rebuild of READ, a published method |
| --- | --- | --- |
| Six drives of one minute | 64 | 46 |
| One drive of one minute | 73 | 58 |

 

A score of 100 would be a perfect draft. In plain words: expect about one signal in three to be cut in the wrong place. Of the signals marked  likely , about four in five were right; of the others, about two in five. It depends on the make: in the first row the scores ran from 46 to 85.

 

These numbers come from our own test, made once before the last changes to the method. The community DBCs are themselves the result of reverse engineering, not the makers' files.

 

Known limits:

 

- Multiplexed messages are not recognised. Their signals are cut as if they were always there.
 
- A counter longer than one byte is cut at the byte.
 
- A message with fewer than 20 frames gets no signals.
 
- Names, factors, offsets and units are always left to you.

 

Do not send frames to a vehicle based on a draft.  A draft is for reading a log. A wrong guess in a plot costs you a minute; a wrong frame on a live bus can cost much more. Analyse only vehicles and systems that you own or are allowed to examine.

 

## In Bridge Web

 

Draft DBC is part of [Bridge Web](https://bridge.plotune.net/), free and without an account. The [DBC Editor documentation](https://www.plotune.net/docs/workspace/dbc-editor) describes what a draft contains. If you do have a DBC, start with [how to decode a CAN log with a DBC file](https://www.plotune.net/research/articles/decode-can-log-with-dbc).

 

[Open Bridge Web](https://bridge.plotune.net/) [Sample log (ASC)](https://www.plotune.net/research/plotune-demo-drive.asc) [Its real DBC](https://www.plotune.net/research/plotune-demo-drive.dbc)

 

## Sources

 

- M. Marchetti and D. Stabili, [READ: Reverse Engineering of Automotive Data Frames](https://iris.unimore.it/bitstream/11380/1185929/1/08466914_mio.pdf), IEEE Transactions on Information Forensics and Security, vol. 14, no. 4, 2019: signal boundaries, counters and checksums from how often each bit changes.
 
- M. E. Verma et al., [CAN-D: A Modular Four-Step Pipeline for Comprehensively Decoding Controller Area Network Data](https://arxiv.org/pdf/2006.05993): byte order and signed values.

Source: https://www.plotune.net/research/articles/draft-dbc-from-can-log
