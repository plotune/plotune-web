# Bridge Web and the desktop application

The same workspace runs in the browser and as an installed application. What each one can do, and how to start.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## One workspace, two ways to run it

 

The Plotune workspace runs in two places:

 

- Bridge Web , in the browser at [bridge.plotune.net](https://bridge.plotune.net/). Nothing to install.
 
- The Plotune Desktop Application , installed on your computer. It is available for Linux as the Debian package `plotune`, the snap `plotune` and the AUR package `plotune-bin`. See the [download page](https://www.plotune.net/download).

 

Both have the same canvases, panels, drawers, menus and shortcuts, and both open the same workspace files. Everything in this documentation applies to both, unless a page says otherwise.

 

## What both can do

 

- Open log files and look at them in panels. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Connect Bridge CAN and Bridge Serial devices on the local network, or through Plotune cloud. See [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices).
 
- Decode CAN with DBC files, run UDS diagnostics and XCP calibration.
 
- Make calculations. See [Calculations](https://www.plotune.net/docs/workspace/calculations).
 
- Record CAN traffic to ASC, BLF, candump or CSV.
 
- Sign in with your Plotune account. The desktop application signs in through your system browser and keeps the session in the system keyring. Bridge Web signs in through a plotune.net window.

 

## Only in the desktop application

 

| Feature | What it means |
| --- | --- |
| Workspace files | Open workspace file… and Save workspace as… in the workspace menu. Workspaces are kept in files on your computer. |
| Native file dialogs and Recent | Files are opened by path, and the add-source menu lists recent files. A workspace reopens its files from their paths. |
| Large logs | Logs of several gigabytes open in windows, without the frame limit that the browser has. |
| PLTX recordings | .pltx files open only in the desktop application. |
| Local CAN interfaces | CAN interface… in the add-source menu: SocketCAN interfaces and Vector VN16xx devices on the computer. |
| Local serial ports | Serial port… in the add-source menu, with the modem lines. |
| Recording to disk | A recording is written to disk while it runs. In the browser, it is kept in memory and saved as a download. |
| Seed-and-key libraries | Native seed-and-key libraries (.so) for security access. |

 

## Only in Bridge Web

 

| Feature | What it means |
| --- | --- |
| No installation | Open the address and start. Updates arrive with the page. |
| Saved in this browser | Workspaces are kept in the browser's storage. The workspace menu says Saved in this browser. Use Export or import… to move a workspace to another computer. |
| Local network permission | The first time Bridge Web connects to a Bridge on the local network, it explains the browser's permission prompt for local network access. |
| Reopening videos | A video file is reopened from the browser's remembered file handle, where the browser supports it. |

 

Bridge Web needs a current desktop browser. When the browser lacks something it needs, Bridge Web shows a notice about it.

 

## Where to start

 

- Open [Bridge Web](https://bridge.plotune.net/) or start the desktop application.
 
- Read [The workspace](https://www.plotune.net/docs/workspace/workspace) for the canvas, the panels and the left rail.
 
- Open a log file with  Add source → Open file…  (`Ctrl+O`), or add a Bridge device.
 
- Add a panel, for example an Oscilloscope, and put signals into it from the Variables drawer. See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).

 

On a Mac, press `⌘` wherever these pages say `Ctrl`.

Source: https://www.plotune.net/docs/workspace/web-and-desktop
