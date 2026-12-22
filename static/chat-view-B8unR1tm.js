import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is`}),`
`,(0,n.jsxs)(r.p,{children:[`With the Plotune connector added to ChatGPT or Claude, you can open Bridge Web inside the conversation. It is the same application as at `,(0,n.jsx)(r.a,{href:`https://bridge.plotune.net`,children:`bridge.plotune.net`}),`, not a picture of it: you open recordings, plot signals, read values, decode CAN with a DBC and make calculations in it.`]}),`
`,(0,n.jsx)(r.p,{children:`You and the assistant work in the same view. You click in it as usual, and the assistant adds panels, places cursors or writes a calculation when you ask. Each sees what the other changed.`}),`
`,(0,n.jsx)(r.h2,{children:`Connect`}),`
`,(0,n.jsxs)(r.p,{children:[`The connector's address is `,(0,n.jsx)(r.code,{children:`https://mcp.plotune.net/mcp`}),`. You sign in with your Plotune account and choose `,(0,n.jsx)(r.strong,{children:`Read only`}),` or `,(0,n.jsx)(r.strong,{children:`Full access`}),`; see `,(0,n.jsx)(r.a,{href:`#access`,children:`Read only and Full access`}),` below.`]}),`
`,(0,n.jsx)(r.h3,{children:`ChatGPT`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Open `,(0,n.jsx)(r.a,{href:`https://chatgpt.com/plugins`,children:`Plugins`}),` and search for Plotune.`]}),`
`,(0,n.jsx)(r.li,{children:`Install it with the plus button, and sign in to Plotune when ChatGPT asks.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`If Plotune is not listed for you, add it by its address: on the Plugins page, choose the plus button, then `,(0,n.jsx)(r.strong,{children:`Add custom MCP server`}),`, enter the address above, and choose `,(0,n.jsx)(r.strong,{children:`Create as a plugin`}),`. Then install it.`]}),`
`,(0,n.jsx)(r.h3,{children:`Claude`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Open `,(0,n.jsx)(r.a,{href:`https://claude.ai/directory/plotune`,children:`Plotune in the connector directory`}),` and choose `,(0,n.jsx)(r.strong,{children:`Connect`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Sign in to Plotune when Claude asks.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Use Claude on the web or the Claude desktop app.`}),`
`,(0,n.jsxs)(r.p,{children:[`The connector also gives the assistant the tools of your Plotune projects. See `,(0,n.jsx)(r.a,{href:`/docs/mcp`,children:`Plotune MCP connector`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Open the view`}),`
`,(0,n.jsx)(r.p,{children:`Start a new chat and say what you want to do with your data, for example:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`"Open Plotune, I want to look at a recording."`}),`
`,(0,n.jsx)(r.li,{children:`"Open the newest recording in my Plotune Files and plot speed and current."`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The view opens empty, in the conversation. One view belongs to one chat: later requests act on the view that is already open.`}),`
`,(0,n.jsx)(r.p,{children:`A narrow view shows one panel at a time, with a bar at the bottom for sources, calculations, panels and settings. Expand the view to full screen for the whole layout.`}),`
`,(0,n.jsx)(r.h2,{children:`Add your data`}),`
`,(0,n.jsx)(r.p,{children:`You add the sources. In the view:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add source → Open file…`}),`, or drop a file onto the left rail. It opens the same formats as Bridge Web, and the file is not uploaded. What the assistant reads from it becomes part of the chat. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/sources`,children:`Sources, files and decoders`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add source → Open from Plotune…`}),` opens a PLTX recording from your projects. It needs Full access.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add source → Nexus Edge…`}),` adds live signals from a Nexus Edge of your projects. It needs Full access.`]}),`
`,(0,n.jsxs)(r.li,{children:[`DBC files are added on the source's `,(0,n.jsx)(r.strong,{children:`Decoders`}),` tab.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The assistant can open one kind of source itself: a recording that is already in Plotune Files, up to 64 MiB. A file you attach to the chat message does not reach the view, so drop it on the view instead.`}),`
`,(0,n.jsx)(r.h2,{children:`What the assistant can do`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Ask for`}),(0,n.jsx)(r.th,{children:`What happens in the view`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A recording from Plotune Files`}),(0,n.jsx)(r.td,{children:`It opens as a source, and the assistant gets its signals`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A panel`}),(0,n.jsx)(r.td,{children:`An Oscilloscope, Values, XY or Recorder is added`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Signals in a panel`}),(0,n.jsx)(r.td,{children:`They are added to a strip you name, a new strip, the state bars, or X and Y`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A value or a comparison`}),(0,n.jsx)(r.td,{children:`The assistant places cursors and reads the values at them, and the difference between A and B`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A time range`}),(0,n.jsx)(r.td,{children:`The Oscilloscope shows that range, or all of it. A live one can be frozen and followed again`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Numbers from the data`}),(0,n.jsx)(r.td,{children:`The assistant reads the samples of a time window, thinned when there are many`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A new signal`}),(0,n.jsxs)(r.td,{children:[`The assistant writes a `,(0,n.jsx)(r.a,{href:`/docs/workspace/calculations`,children:`calculation`}),`, checks it and saves it in the view`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`A recording of live signals`}),(0,n.jsx)(r.td,{children:`The Recorder starts and stops. It needs Full access`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`The assistant cannot add files from your computer or DBC files, connect devices, send CAN frames, change calibration or press `,(0,n.jsx)(r.strong,{children:`Save workspace to file`}),`. You do these yourself, where the view has them.`]}),`
`,(0,n.jsxs)(r.p,{children:[`The tools are the ones in `,(0,n.jsx)(r.a,{href:`/docs/workspace/mcp-server`,children:`Agent tools`}),`, with `,(0,n.jsx)(r.code,{children:`view_`}),` before each name, except the ones for extension panels. They are always on in the chat; there is no switch to turn on.`]}),`
`,(0,n.jsx)(`h2`,{id:`access`,children:`Read only and Full access`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{}),(0,n.jsx)(r.th,{children:`Read only`}),(0,n.jsx)(r.th,{children:`Full access`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Open files from your computer`}),(0,n.jsx)(r.td,{children:`Yes`}),(0,n.jsx)(r.td,{children:`Yes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Panels, cursors and calculations, by you and the assistant`}),(0,n.jsx)(r.td,{children:`Yes`}),(0,n.jsx)(r.td,{children:`Yes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`The assistant opens a recording from Plotune Files`}),(0,n.jsx)(r.td,{children:`Yes`}),(0,n.jsx)(r.td,{children:`Yes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`The view is signed in to your account`}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsx)(r.td,{children:`Yes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`Open from Plotune…`}),` and `,(0,n.jsx)(r.strong,{children:`Nexus Edge…`})]}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsx)(r.td,{children:`Yes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Save to Plotune Files`}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsx)(r.td,{children:`Yes`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`With Read only, nothing is written to the cloud. When you save, the view says `,(0,n.jsx)(r.strong,{children:`Not saved: this connection is Read only`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Your role still applies with Full access. If you are a Viewer in all your workspaces, the assistant can open the view and read from it, but not change it or open a recording.`}),`
`,(0,n.jsxs)(r.p,{children:[`You choose the access when you connect. To change it later, open `,(0,n.jsx)(r.a,{href:`/docs/console#apps`,children:`Apps`}),` in your workspace on plotune.net.`]}),`
`,(0,n.jsx)(r.h2,{children:`Save`}),`
`,(0,n.jsxs)(r.p,{children:[`The chat does not let the view download files. With Full access, everything you save in the view goes to Plotune Files instead: the panels, sources and calculations with `,(0,n.jsx)(r.strong,{children:`Save workspace to file`}),`, a Recorder's file, or a DBC from the `,(0,n.jsx)(r.a,{href:`/docs/workspace/dbc-editor`,children:`DBC Editor`}),`.`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose a project under `,(0,n.jsx)(r.strong,{children:`Project`}),` in your account's cloud devices window.`]}),`
`,(0,n.jsx)(r.li,{children:`Save as usual. The file is uploaded to that project.`}),`
`,(0,n.jsx)(r.li,{children:`The chat offers to open the download link. The link works for 10 minutes; after that, download the file from Plotune Files.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`If the file was not saved, the view says why, for example `,(0,n.jsx)(r.strong,{children:`Not saved: choose a project in Plotune`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Limits`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Nothing is kept in the view.`}),` A new view, or a reloaded one, starts empty. Save first if you want to continue later.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Some sources do not work in the chat.`}),` The view can reach only Plotune. Serial ports, Bridge devices, MQTT and WebSocket servers, extensions and map tiles need `,(0,n.jsx)(r.a,{href:`https://bridge.plotune.net`,children:`Bridge Web`}),` in its own tab, or the desktop application.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Recordings the assistant opens`}),` can be up to 64 MiB. Open a larger file yourself.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Reload the view`}),` appears when the assistant can no longer reach the view. The reloaded view starts empty.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`No view appears:`}),` the chat application cannot show views, or it still has an old list of tools. Refresh or reconnect the Plotune connector and start a new chat.`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};