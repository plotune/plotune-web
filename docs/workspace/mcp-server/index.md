# Local MCP server

The MCP server of the desktop application: turning it on, connecting an AI assistant, and what the assistant can do.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What it is for

 

The Plotune Desktop Application has an MCP server of its own, for AI assistants on your computer, such as Claude Code or Claude Desktop. Through it, an assistant can see what is open in the workspace, read signal values, and put signals into panels, the same way you do with clicks. Desktop application on Linux.

 

It is a different server from the Plotune MCP server at `mcp.plotune.net`, which reaches your Plotune projects in the cloud. See [Plotune MCP connector](https://www.plotune.net/docs/mcp) for that one.

 

The server is off until you turn it on. It listens only on your own computer, at `http://127.0.0.1:43118/mcp`, and every request needs its token.

 

## Turning it on

 

Open the workspace menu at the foot of the left rail:

 

- Choose  MCP server . A check mark shows it is on, and a message says  MCP server on .
 
- Choose  Copy MCP config . The configuration for your assistant, with the address and the token, is now on the clipboard.
 
- Paste it into your assistant's MCP settings. The server is named `plotune-desk` there.

 

The token is never shown; it is only copied.  New MCP token  makes a new one: the old token stops working, and the new configuration is on the clipboard. Choose  MCP server  again to turn the server off.

 

If another program uses port 43118, the server cannot start and the message says so.

 

## What an assistant can do

 

| Tool | What it does |
| --- | --- |
| list_sources | Lists the sources: number, name, kind, whether open, and how many signals |
| list_signals | Lists signals with their name, unit, source, time span and latest value |
| read_window | Reads the samples of signals in a time window, thinned when there are many |
| list_panels | Lists the panels of the current canvas and their signals |
| add_panel | Adds a panel to the current canvas, as Add panel does |
| add_signals | Adds signals to a panel, as Add to… does |
| remove_signals | Removes signals from a panel |
| oscilloscope_set_span | Sets how much time a live Oscilloscope shows |
| oscilloscope_set_running | Freezes a live Oscilloscope, or lets it follow again |
| recorder_start, recorder_stop | Presses Record or Stop on a Recorder |
| recorder_last_file | Tells the name and path of a Recorder's last file |

 

An assistant works on the workspace as it is open: what it changes, you see at once, and you can undo it as if you had done it. It cannot open files, connect devices, send CAN frames or change calibration.

Source: https://www.plotune.net/docs/workspace/mcp-server
