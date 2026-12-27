# Workspace documentation

How to use the Plotune workspace in Bridge Web and in the Plotune Desktop Application: sources, panels, calculations, recording, devices and extensions.

[All documentation](https://www.plotune.net/docs)

All workspace pages

Bridge Web and the Plotune Desktop Application are the same workspace. You open log files or connect devices, network sources and extensions as sources, then look at their signals in panels on one or more canvases. Each page below describes one part of the interface, with the names of its buttons and menus as the app shows them.

Bridge Web runs at [bridge.plotune.net](https://bridge.plotune.net/). The desktop application is on the [download page](https://www.plotune.net/download). Start with [Bridge Web and the desktop application](https://www.plotune.net/docs/workspace/web-and-desktop) and [The workspace](https://www.plotune.net/docs/workspace/workspace).

## Getting started

- [Bridge Web and the desktop application](https://www.plotune.net/docs/workspace/web-and-desktop) The same workspace runs in the browser and as an installed application. What each one can do, and how to start.

- [The workspace](https://www.plotune.net/docs/workspace/workspace) Canvases, floating and docked panels, the panel title bar, the left rail and its drawers, and the command palette.

- [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources) Opening log files, the formats the workspace reads, source numbers and colours, DBCs and decoders, log sets and time offsets.

- [Variables and adding signals](https://www.plotune.net/docs/workspace/variables) Finding a signal in the Variables drawer and putting it into a panel by dragging or with Add to.

- [Recording, export and saving](https://www.plotune.net/docs/workspace/recording-and-saving) Recording with the Recorder, exporting what a panel shows, and saving, opening and sharing workspaces.

- [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices) Adding a Bridge CAN or Bridge Serial device on the local network or through Plotune cloud, connecting it and starting a capture.

- [Interfaces and network sources](https://www.plotune.net/docs/workspace/live-sources) CAN interfaces and serial ports of the computer, Nexus Edge devices, MQTT, WebSocket, TCP, UDP and DDS, and how their messages become signals.

- [Serial decoders](https://www.plotune.net/docs/workspace/serial-decoders) Turning serial, TCP and UDP bytes into signals: line text, fixed binary frames, NMEA, Modbus RTU, SCPI and JSON.

- [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions) Connecting an extension, its settings, and the panels it shows: lock and trust, signal zones, links and warnings.

- [Agent tools](https://www.plotune.net/docs/workspace/mcp-server) Letting an AI assistant work in the workspace: the local MCP server of the desktop application, WebMCP in Bridge Web, and the tools.

- [Plotune in ChatGPT and Claude](https://www.plotune.net/docs/workspace/chat-view) Opening Bridge Web inside a chat: how to connect, what the assistant does in the view and what you do, Read only and Full access, saving and limits.

## Components

- [Oscilloscope](https://www.plotune.net/docs/workspace/oscilloscope) Signals over time in strips, with cursors, notes, zoom and a value column.

- [Values](https://www.plotune.net/docs/workspace/values) Latest value, minimum, maximum, mean and standard deviation of chosen signals.

- [Recorder](https://www.plotune.net/docs/workspace/recorder) Live signals or CAN frames recorded to PLTX, CSV, ASC, BLF or candump, saved as a download or to disk, and uploaded to Plotune.

- [Route](https://www.plotune.net/docs/workspace/route) Live signals or events sent to an extension, at a chosen rate or when a trigger becomes true.

- [XY](https://www.plotune.net/docs/workspace/xy) One signal against others: an X signal and one or more Y signals, each Y in its own strip.

- [Trace](https://www.plotune.net/docs/workspace/trace) Every CAN frame by time, by identifier or as ISO-TP messages, with filters and decoded names.

- [Generator](https://www.plotune.net/docs/workspace/generator) Lists of CAN frames, DBC messages and serial commands, sent once or periodically.

- [Terminal](https://www.plotune.net/docs/workspace/terminal) Serial traffic as text or hex, with a command line to send.

- [Video](https://www.plotune.net/docs/workspace/video) A video file played in step with the workspace time, with a time offset and signal overlays.

- [Map](https://www.plotune.net/docs/workspace/map) A track from a latitude and a longitude signal, coloured by a third signal, with optional map tiles.

- [Diagnostics](https://www.plotune.net/docs/workspace/diagnostics) UDS requests to an ECU: sessions, security access, fault memory and identifiers.

- [Calibration](https://www.plotune.net/docs/workspace/calibration) XCP calibration of characteristics from an A2L, online on an ECU or offline on a HEX or S-record image.

## Tools

- [DBC Editor](https://www.plotune.net/docs/workspace/dbc-editor) A tool to open, read, edit and save a DBC file: the message tree and search, messages, signals, the bit layout, errors and saving.

- [Recording files](https://www.plotune.net/docs/workspace/recording-files) A tool to split a recording or a log set into pieces, or save one time range of it, as PLTX or in the format it came in.

- [ODX Explorer](https://www.plotune.net/docs/workspace/odx-explorer) A tool to read ODX and PDX diagnostic databases: variants and inheritance, search, services with their byte layout and decoding, DIDs, DTCs, jobs, export to Diagnostics, Compare and Checker.

- [CAN Test Runner](https://www.plotune.net/docs/workspace/can-test-runner) A tool to run the CAPL programs and test modules of a CANoe project on a simulated CAN bus: opening a project, outcomes, trace, output and what is not supported.

## Calculations

- [Calculations](https://www.plotune.net/docs/workspace/calculations) New signals computed from other signals: the Calculations drawer, the calculation panel and the workflow from inputs to saved outputs.

- [Calculation language and functions](https://www.plotune.net/docs/workspace/calculation-reference) The language basics, every helper function and the math library, with arguments, results and an example each.

Source: https://www.plotune.net/docs/workspace
