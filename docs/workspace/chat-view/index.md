# Plotune in ChatGPT and Claude

Opening Bridge Web inside a chat: how to connect, what the assistant does in the view and what you do, Read only and Full access, saving and limits.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What it is

 

With the Plotune connector added to ChatGPT or Claude, you can open Bridge Web inside the conversation. It is the same application as at [bridge.plotune.net](https://bridge.plotune.net/), not a picture of it: you open recordings, plot signals, read values, decode CAN with a DBC and make calculations in it.

 

You and the assistant work in the same view. You click in it as usual, and the assistant adds panels, places cursors or writes a calculation when you ask. Each sees what the other changed.

 

## Connect

 

The connector's address is `https://mcp.plotune.net/mcp`. You sign in with your Plotune account and choose  Read only  or  Full access ; see [Read only and Full access](https://www.plotune.net/docs/workspace/chat-view/#access) below.

 

### ChatGPT

 

- Open [Plugins](https://chatgpt.com/plugins) and search for Plotune.
 
- Install it with the plus button, and sign in to Plotune when ChatGPT asks.

 

If Plotune is not listed for you, add it by its address: on the Plugins page, choose the plus button, then  Add custom MCP server , enter the address above, and choose  Create as a plugin . Then install it.

 

### Claude

 

- Open [Plotune in the connector directory](https://claude.ai/directory/plotune) and choose  Connect .
 
- Sign in to Plotune when Claude asks.

 

Use Claude on the web or the Claude desktop app.

 

The connector also gives the assistant the tools of your Plotune projects. See [Plotune MCP connector](https://www.plotune.net/docs/mcp).

 

## Open the view

 

Start a new chat and say what you want to do with your data, for example:

 

- "Open Plotune, I want to look at a recording."
 
- "Open the newest recording in my Plotune Files and plot speed and current."

 

The view opens empty, in the conversation. One view belongs to one chat: later requests act on the view that is already open.

 

A narrow view shows one panel at a time, with a bar at the bottom for sources, calculations, panels and settings. Expand the view to full screen for the whole layout.

 

## Add your data

 

You add the sources. In the view:

 

- Add source → Open file… , or drop a file onto the left rail. It opens the same formats as Bridge Web, and the file is not uploaded. What the assistant reads from it becomes part of the chat. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Add source → Open from Plotune…  opens a PLTX recording from your projects. It needs Full access.
 
- Add source → Nexus Edge…  adds live signals from a Nexus Edge of your projects. It needs Full access.
 
- DBC files are added on the source's  Decoders  tab.

 

The assistant can open one kind of source itself: a recording that is already in Plotune Files, up to 64 MiB. A file you attach to the chat message does not reach the view, so drop it on the view instead.

 

## What the assistant can do

 

| Ask for | What happens in the view |
| --- | --- |
| A recording from Plotune Files | It opens as a source, and the assistant gets its signals |
| A panel | An Oscilloscope, Values, XY or Recorder is added |
| Signals in a panel | They are added to a strip you name, a new strip, the state bars, or X and Y |
| A value or a comparison | The assistant places cursors and reads the values at them, and the difference between A and B |
| A time range | The Oscilloscope shows that range, or all of it. A live one can be frozen and followed again |
| Numbers from the data | The assistant reads the samples of a time window, thinned when there are many |
| A new signal | The assistant writes a calculation, checks it and saves it in the view |
| A recording of live signals | The Recorder starts and stops. It needs Full access |

 

The assistant cannot add files from your computer or DBC files, connect devices, send CAN frames, change calibration or press  Save workspace to file . You do these yourself, where the view has them.

 

The tools are the ones in [Agent tools](https://www.plotune.net/docs/workspace/mcp-server), with `view_` before each name, except the ones for extension panels. They are always on in the chat; there is no switch to turn on.

 

## Read only and Full access

 

| Item | Read only | Full access |
| --- | --- | --- |
| Open files from your computer | Yes | Yes |
| Panels, cursors and calculations, by you and the assistant | Yes | Yes |
| The assistant opens a recording from Plotune Files | Yes | Yes |
| The view is signed in to your account | No | Yes |
| Open from Plotune… and Nexus Edge… | No | Yes |
| Save to Plotune Files | No | Yes |

 

With Read only, nothing is written to the cloud. When you save, the view says  Not saved: this connection is Read only .

 

Your role still applies with Full access. If you are a Viewer in all your workspaces, the assistant can open the view and read from it, but not change it or open a recording.

 

You choose the access when you connect. To change it later, open [Apps](https://www.plotune.net/docs/console#apps) in your workspace on plotune.net.

 

## Save

 

The chat does not let the view download files. With Full access, everything you save in the view goes to Plotune Files instead: the panels, sources and calculations with  Save workspace to file , a Recorder's file, or a DBC from the [DBC Editor](https://www.plotune.net/docs/workspace/dbc-editor).

 

- Choose a project under  Project  in your account's cloud devices window.
 
- Save as usual. The file is uploaded to that project.
 
- The chat offers to open the download link. The link works for 10 minutes; after that, download the file from Plotune Files.

 

If the file was not saved, the view says why, for example  Not saved: choose a project in Plotune .

 

## Limits

 

- Nothing is kept in the view.  A new view, or a reloaded one, starts empty. Save first if you want to continue later.
 
- Some sources do not work in the chat.  The view can reach only Plotune. Serial ports, Bridge devices, MQTT and WebSocket servers, extensions and map tiles need [Bridge Web](https://bridge.plotune.net/) in its own tab, or the desktop application.
 
- Recordings the assistant opens  can be up to 64 MiB. Open a larger file yourself.
 
- Reload the view  appears when the assistant can no longer reach the view. The reloaded view starts empty.
 
- No view appears:  the chat application cannot show views, or it still has an old list of tools. Refresh or reconnect the Plotune connector and start a new chat.

Source: https://www.plotune.net/docs/workspace/chat-view
