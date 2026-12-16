# Bridge Web and the desktop application

The same workspace runs in the browser and as an installed application. What each one can do, and how to start.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## One workspace, two ways to run it

 

The Plotune workspace runs in two places:

 

- Bridge Web , in the browser at [bridge.plotune.net](https://bridge.plotune.net/). Nothing to install.
 
- The Plotune Desktop Application , installed on your computer. On Linux it is available as the Debian package `plotune`, the snap `plotune` and the AUR package `plotune-bin`. On Windows it is available as an installer (`.exe`) and an MSIX package. See the [download page](https://www.plotune.net/download).

 

Both have the same canvases, panels, drawers, menus and shortcuts, and both open the same workspace files. Everything in this documentation applies to both, unless a page says otherwise.

 

## What both can do

 

- Open log files and look at them in panels. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Connect Bridge CAN and Bridge Serial devices on the local network, or through Plotune cloud. See [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices).
 
- Read Nexus Edge CAN devices of your Plotune projects, MQTT brokers and WebSocket servers. See [Interfaces and network sources](https://www.plotune.net/docs/workspace/live-sources).
 
- Use serial ports and SLCAN CAN adapters of the computer. Bridge Web reaches them through the browser's serial port access.
 
- Turn serial bytes into signals with serial decoders, including NMEA, Modbus RTU and SCPI. See [Serial decoders](https://www.plotune.net/docs/workspace/serial-decoders).
 
- Connect extensions and show their panels. See [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions).
 
- Decode CAN with DBC files, run UDS diagnostics and XCP calibration.
 
- Make calculations. See [Calculations](https://www.plotune.net/docs/workspace/calculations).
 
- Record live signals and CAN frames with the [Recorder](https://www.plotune.net/docs/workspace/recorder), and send live signals to an extension with [Route](https://www.plotune.net/docs/workspace/route).
 
- Sign in with your Plotune account. The desktop application signs in through your system browser and keeps the session in the system keyring. Bridge Web signs in through a plotune.net window.

 

## Only in the desktop application

 

| Feature | What it means |
| --- | --- |
| Workspace files | Open workspace file… and Save workspace as… in the workspace menu. Workspaces are kept in files on your computer. |
| Native file dialogs and Recent | Files are opened by path, and the add-source menu lists recent files. A workspace reopens its files from their paths. |
| Large logs | Logs of several gigabytes open in windows, without the frame limit that the browser has. |
| PLTX recordings | .pltx files open only in the desktop application. |
| Local CAN interfaces | CAN interface… in the add-source menu also lists SocketCAN interfaces and Vector VN16xx devices. Linux only. |
| TCP, UDP and DDS | Network → TCP…, UDP… and DDS… in the add-source menu. Linux only. |
| Extensions from a folder | Extension… → Folder… starts an extension program from its folder. See Extensions and extension panels. |
| Recording to disk | The Recorder writes its file to disk while it records, in Documents/Plotune/Recordings. In the browser, a recording is kept in memory and saved as a download. Linux only. |
| Local MCP server | An AI assistant on your computer can read and change the workspace. Linux only. See Agent tools. |
| Seed-and-key libraries | Native seed-and-key libraries (.so) for security access. Linux only. |

 

On Windows, the desktop application does not have these yet: serial ports and SLCAN adapters, Nexus Edge devices, and the features marked  Linux only  above.

 

## Only in Bridge Web

 

| Feature | What it means |
| --- | --- |
| No installation | Open the address and start. Updates arrive with the page. |
| Saved in this browser | Workspaces are kept in the browser's storage. The workspace menu says Saved in this browser. Use Export or import… to move a workspace to another computer. |
| Local network permission | The first time Bridge Web connects to a Bridge on the local network, it explains the browser's permission prompt for local network access. |
| Reopening videos | A video file is reopened from the browser's remembered file handle, where the browser supports it. |
| Upload to Plotune | The Recorder can upload each saved file to a project's files in Plotune. See Recorder. |
| WebMCP | An AI assistant in the browser can read and change the workspace, where the browser has WebMCP. See Agent tools. |

 

Bridge Web needs a current desktop browser. Chrome, Edge and other Chromium browsers are supported. Serial ports need the browser's serial port access, which Chromium browsers have. When the browser lacks something it needs, Bridge Web shows a notice about it.

 

## Where to start

 

- Open [Bridge Web](https://bridge.plotune.net/) or start the desktop application.
 
- Read [The workspace](https://www.plotune.net/docs/workspace/workspace) for the canvas, the panels and the left rail.
 
- Open a log file with  Add source → Open file…  (`Ctrl+O`), or add a device.
 
- Add a panel, for example an Oscilloscope, and put signals into it from the Variables drawer. See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).

 

On a Mac, press `⌘` wherever these pages say `Ctrl`.

Source: https://www.plotune.net/docs/workspace/web-and-desktop
