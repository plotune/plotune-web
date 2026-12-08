# Recording, export and saving

Recording CAN traffic to a file, exporting what a panel shows, and saving, opening and sharing workspaces.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## Recording CAN traffic

 

The recording controls are in the top bar, to the left of  Start capture .

 

- Connect a device. See [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices).  Record  stays unavailable until a device is connected.
 
- Pick the file format in the format menu:

 

| Format | File |
| --- | --- |
| ASC | Vector ASC text, .asc |
| BLF | Vector binary logging format, .blf |
| candump | SocketCAN candump log, .log |
| CSV | Spreadsheet, .csv |
 
- Press  Record . While it runs, the button becomes  Stop and save .
 
- Press  Stop and save  to finish the file.

 

The recording takes every frame from the device stream, in order, including CAN FD frames. It does not depend on what the Trace shows. Frames that the device reports as lost are counted, and noted in the formats that can hold a note.

 

Where the file goes:

 

- Bridge Web  keeps the recording in memory, up to a size limit, and saves it as a download when you stop.
 
- The Plotune Desktop Application  writes the file to disk while it records.

 

A saved recording opens like any other log file. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).

 

## Exporting from panels

 

| Panel | Export |
| --- | --- |
| Oscilloscope | More → Copy image, and More → Download CSV of the signals in view |
| Trace | More → Copy selected row |
| Terminal | More → Copy selection and More → Export text |
| Diagnostics | More → Copy transcript |
| Calibration | More → Export DCM… |

 

The Oscilloscope's CSV opens again as a source.

 

## Saving workspaces

 

A workspace holds your canvases, panels and their settings, the list of sources with their numbers, colours, offsets and decoders, and your calculations. It is saved as you work.

 

The data itself is not in the workspace. A file source keeps the file's name, and the file must be opened again after a restart. Right-click a closed file in Sources and choose  Locate…  to point to it. In the desktop application, files are reopened from their paths.

 

### The workspace menu

 

Open it with the button at the foot of the left rail.

 

- Saved in this browser  (Bridge Web) shows where the workspace lives. If saving fails, the menu says  Not saved  instead.
 
- Rename workspace… ,  New workspace… ,  Open workspace…  and  Duplicate workspace…  work on the workspaces you have.
 
- Open workspace file…  and  Save workspace as…  read and write workspace files. Desktop application only.
 
- Export or import…  opens the export dialog.
 
- About Plotune Bridge  shows information about the app.

 

### Export or import

 

Export or import…  moves a workspace between computers and browsers.

 

- Copy  puts the workspace JSON on the clipboard.  Download  saves it as `name.bridge-workspace.json`.
 
- To import, paste the JSON, or use  Choose a file… .
 
- After importing, use  Locate…  to link the DBC files that were on the other computer.

Source: https://www.plotune.net/docs/workspace/recording-and-saving
