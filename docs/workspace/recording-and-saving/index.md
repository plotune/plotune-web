# Recording, export and saving

Recording with the Recorder, exporting what a panel shows, and saving, opening and sharing workspaces.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## Recording

 

Recording is done with a [Recorder](https://www.plotune.net/docs/workspace/recorder) panel. Add one from the panel gallery, put live signals or CAN channels into it, and press  Record .  Stop  saves the file.

 

A Recorder writes one of these formats, chosen in its  Configure  window:

 

| Format | What it records | File |
| --- | --- | --- |
| PLTX | The Recorder's live signals | Plotune recording, .pltx |
| CSV | The Recorder's live signals | Spreadsheet, .csv |
| ASC | Every frame of the Recorder's CAN channels | Vector ASC text, .asc |
| BLF | Every frame of the Recorder's CAN channels | Vector binary logging format, .blf |
| candump | Every frame of the Recorder's CAN channels | SocketCAN candump log, .log |
| CSV (CAN frames) | Every frame of the Recorder's CAN channels | Spreadsheet, .csv |

 

Where the file goes:

 

- Bridge Web  keeps the recording in memory, up to a size limit, and saves it as a download when you stop. It can also upload the file to a project's files in Plotune.
 
- The Plotune Desktop Application  writes the file to disk while it records, in `Documents/Plotune/Recordings`.

 

Notes you send from the Recorder while it records are in the PLTX file itself. For the other formats, the workspace keeps them for the file. See [Recorder](https://www.plotune.net/docs/workspace/recorder).

 

Open  beside the saved file's name opens the recording, and it opens later like any other log file. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).

 

## Exporting from panels

 

| Panel | Export |
| --- | --- |
| Sources | Save as PLTX in a file's menu: the whole file with its notes, as a new PLTX file. A CAN log keeps its data frames |
| Oscilloscope | Copy image, More → Save view as PLTX, and More → Download CSV of the view |
| Trace | More → Copy selected row |
| Terminal | More → Copy selection and More → Export text |
| Diagnostics | More → Copy transcript |
| Calibration | More → Export DCM… |

 

The Oscilloscope's CSV opens again as a source.

 

## Saving workspaces

 

A workspace holds your canvases, panels and their settings, the list of sources with their numbers, colours, offsets and decoders, and your calculations. It is saved as you work.

 

The data itself is not in the workspace. A file source keeps the file's name. In Chrome and Edge, Bridge Web remembers the recordings you opened and opens them again after a reload. After the browser was closed, press  Reopen  on the file in Sources and allow the browser to read it. Other browsers, and Brave unless its File System Access setting is turned on, cannot remember files: right-click a closed file in Sources and choose  Locate…  to point to it. In the desktop application, files are reopened from their paths.

 

### The workspace menu

 

Open it with the button at the foot of the left rail.

 

- Saved in this browser  (Bridge Web) shows where the workspace lives. If saving fails, the menu says  Not saved  instead.
 
- Rename workspace… ,  New workspace… ,  Open workspace…  and  Duplicate workspace…  work on the workspaces you have.
 
- Settings…  opens the settings:  Agent tools  (see [Agent tools](https://www.plotune.net/docs/workspace/mcp-server)) and  About , which shows the product, version, target and commit of the app.

 

### Workspace files

 

Save workspace to file  and  Open workspace file  are in the top bar, before the arrange buttons, and in the command palette (`Ctrl+K`). Use them to move a workspace between computers and browsers.

 

- Save workspace to file  saves the workspace as `name.bridge-workspace.json`. Bridge Web downloads it; the desktop application asks where to save it.
 
- Open workspace file  adds the file as a new workspace and opens it. The workspace you had stays in  Open workspace… .
 
- DBC files are not in the workspace file, only their names. If one is missing on this computer, the source's  Decoders  tab shows  Locate… .

Source: https://www.plotune.net/docs/workspace/recording-and-saving
