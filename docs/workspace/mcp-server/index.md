# Agent tools

Letting an AI assistant work in the workspace: the local MCP server of the desktop application, WebMCP in Bridge Web, and the tools.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What it is for

 

An AI assistant can work in the workspace the way you do with clicks: see what is open, read signal values, and put signals into panels. The desktop application offers this through a local MCP server; Bridge Web offers the same tools to the browser through WebMCP.

 

Both are off until you turn them on in  Settings → Agent tools . Open  Settings…  from the workspace menu at the foot of the left rail.

 

They are different from the Plotune MCP server at `mcp.plotune.net`, which reaches your Plotune projects in the cloud. See [Plotune MCP connector](https://www.plotune.net/docs/mcp) for that one. That connector can also open Bridge Web inside a chat, with the same tools: see [Plotune in ChatGPT and Claude](https://www.plotune.net/docs/workspace/chat-view).

 

## Desktop application: local MCP server

 

For AI assistants on your computer, such as Claude Code or Claude Desktop. Desktop application on Linux. The server listens only on your own computer, at `http://127.0.0.1:43118/mcp`, and every request needs its token.

 

In  Settings → Agent tools :

 

- Turn on  MCP server . A message says  MCP server on .
 
- Choose  Copy MCP config . The configuration for your assistant, with the address and the token, is now on the clipboard.
 
- Paste it into your assistant's MCP settings. The server is named `plotune-desk` there.

 

The token is never shown; it is only copied.  New MCP token  makes a new one: the old token stops working, and the new configuration is on the clipboard. Turn  MCP server  off to stop the server.

 

If another program uses port 43118, the server cannot start and the message says so.

 

## Bridge Web: WebMCP

 

WebMCP lets a web page offer tools to an AI assistant in the browser. Bridge Web registers the workspace tools with the browser only while  WebMCP  is on in  Settings → Agent tools . Bridge Web remembers the choice in this browser.

 

The switch can be turned on only where the browser has WebMCP; elsewhere it stays off, and its info icon says so. Today that is Chrome, Edge or Brave, version 146 or newer, with WebMCP turned on. Firefox and Safari do not have it yet.

 

### Turn on WebMCP in the browser

 

If the info icon next to  WebMCP  says the browser has no WebMCP:

 

- Open the browser's flags page: `chrome://flags/#enable-webmcp-testing` in Chrome, `edge://flags/#enable-webmcp-testing` in Edge, `brave://flags/#enable-webmcp-testing` in Brave. You can also search that page for "WebMCP".
 
- Set the WebMCP flag to  Enabled .
 
- Choose  Relaunch , so the browser restarts.
 
- Open Bridge Web again and turn on  WebMCP  in  Settings → Agent tools .

 

While  WebMCP  is on, the tools are at `document.modelContext`, and also at the older `navigator.modelContext` for assistants that still look there: `getTools()` lists them and `executeTool(tool, arguments)` calls one.

 

An assistant reaches the tools through the browser:

 

- Claude Code, with the Chrome DevTools MCP server connected to that Chrome window.
 
- Claude in Chrome, which can call the page's tools from the page.

 

## What an assistant can do

 

| Tool | What it does |
| --- | --- |
| list_sources | Lists the sources: number, name, kind, whether open, and how many signals |
| list_signals | Lists signals with their name, unit, source, time span and latest value |
| read_window | Reads the samples of signals in a time window, thinned when there are many |
| list_panels | Lists the panels of the current canvas, their signals and where each sits (strip, state bars, X or Y) |
| add_panel | Adds an Oscilloscope, Values, XY, Route (desktop application) or Recorder to the current canvas, as Add panel does |
| add_signals | Adds signals to a panel, as Add to… does: to an Oscilloscope strip, a new strip or the state bars, or as X or Y on an XY |
| remove_signals | Removes signals from a panel, or all of them |
| panel_read | Reads what a panel shows as numbers: Oscilloscope values at the cursors and B−A, Values latest, min, max, mean and std dev, XY values at the cursors, Route target, mode, rate and state |
| panel_set_cursors | Places an Oscilloscope's cursors (C1–C4 and the A/B pair) or an XY's two cursors |
| oscilloscope_set_view | Shows a time range on an Oscilloscope, or fits it all |
| values_reset | Presses Reset live values on a Values panel |
| oscilloscope_set_span | Sets how much time a live Oscilloscope shows |
| oscilloscope_set_running | Freezes a live Oscilloscope, or lets it follow again |
| recorder_start, recorder_stop | Presses Record or Stop on a Recorder |
| recorder_last_file | Tells the name and path of a Recorder's last file |
| list_extension_panels | Lists the extension panels: whether each is open, connected and locked |
| read_extension_panel | Reads an extension panel: its fields with their limits, displays, buttons and signal zones |
| set_extension_field | Sets one field of an unlocked extension panel and gives the value now in effect |
| run_extension_action | Presses one button of an unlocked extension panel |
| calculation_reference | Gives the calculation language reference |
| calculation_list, calculation_get | Lists the calculations, or reads one with its code and state |
| calculation_check | Checks calculation code without saving it |
| calculation_create, calculation_update | Makes a calculation, or changes one |
| calculation_duplicate, calculation_delete | Duplicates or deletes a calculation |

 

An assistant works on the workspace as it is open: what it changes, you see at once, and you can undo it as if you had done it. On an extension panel it has the same limits as a click: a  Locked  panel refuses, and only you can unlock it. A field or button that needs a confirmation asks you in a dialog, and nothing is sent until you answer. An extension's button can move real hardware, so there is no undo for it.

 

It cannot open files, connect devices, send CAN frames or change calibration.

Source: https://www.plotune.net/docs/workspace/mcp-server
