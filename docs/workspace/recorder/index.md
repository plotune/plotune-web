# Recorder

Live signals or CAN frames recorded to PLTX, CSV, ASC, BLF or candump, saved as a download or to disk, and uploaded to Plotune.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Recorder writes live data to a file: the live signals you put into it, or every frame of the CAN channels you put into it. It records only what is in the panel. Several Recorders can record at the same time, each to its own file.

 

A Recorder panel recording three live signals of the extension Lab bench (speed, current and temperature), with their latest values and units. The title row shows the running clock and the size written so far, and the Stop, Configure, Add signals and More buttons.

 

- Record  starts the recording. While it runs, it becomes  Stop .
 
- The status:  the time since the start and the size written. Lost data is counted here too.
 
- Configure  sets the format and the file name.
 
- Add signals  opens the Variables drawer.
 
- More  has  Remove all signals , and  Add Notes  when the Notes row was removed.
 
- The rows:  one per signal, with its source, its latest value and its unit; or one per CAN channel. The last row is  Notes .

 

While a recording runs, the list of signals and  Configure  are locked.

 

## Adding signals and CAN channels

 

- Signals:  drag live signals from the Variables drawer onto the panel, or select them and use  Add to…  with the Recorder's name. A Recorder takes up to 25 signals. Signals of a log file cannot be recorded: the menu says  Live signals only .
 
- CAN channels:  drag a live CAN source, or one of its channels, from the Sources drawer onto the panel. Or right-click the source or channel and pick the Recorder under  Add to . A Recorder takes up to 64 CAN channels.

 

To remove a row, select it and press `Delete`, or right-click it.

 

## Notes while recording

 

Type into the  Notes  row and press `Enter`, or the send button. The note gets the time you sent it, and up to 500 characters. It is a live note of the workspace, so you can also send one when nothing records, and it does not matter which Recorder you use:

 

- PLTX:  every PLTX recording that is running writes the note into its file as you send it, unless its Recorder has no Notes row. Editing or deleting the live note later does not change the file.
 
- CSV, ASC, BLF and candump  files have no place for notes. At  Stop , the workspace keeps the notes you sent during the recording for that file, and shows them when you open it in this workspace. In another workspace, or on another computer, they are not there.

 

A workspace holds up to 200 live notes. To remove the row, select it and press `Delete`, or right-click it.

 

## Format and name

 

Configure  opens a window with:

 

| Setting | Choices |
| --- | --- |
| Format | Signals: PLTX or CSV. CAN frames: ASC, BLF, candump or CSV. |
| Name | The start of the file name, up to 48 characters. The file is named name-YYYYMMDD-HHMMSS with the format's extension. |
| Upload to Plotune | Bridge Web only. See below. |

 

A signals format records the panel's signals. A CAN frames format records every frame of the panel's CAN channels, in order, including CAN FD frames, whatever any Trace shows. Frames the device reports as lost are counted, and noted in the formats that can hold a note.

 

BLF is offered only where the browser can compress; otherwise the Recorder writes PLTX.

 

## Where the file goes

 

- Bridge Web  keeps the recording in memory, up to a size limit, and saves it as a download when you press  Stop .
 
- The Plotune Desktop Application  writes the file to disk while it records, in `Documents/Plotune/Recordings`, so a crash does not lose what was already written.

 

After  Stop , the title row shows the file's name; point at it for its size and frame or sample count.  Open  opens it as a source, with its notes. If saving failed,  Retry  saves it again. Nothing is opened or plotted by itself, and you can open the file later like any log. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).

 

## Upload to Plotune

 

In Bridge Web, turn on  Upload to Plotune  in  Configure  to send each saved file to the files of a Plotune project, in the background. You must be signed in, and the file goes to the project chosen under  Project  in your account's cloud devices window. A message says where the file went, or why it could not go, for example when the project has no storage left or your role cannot upload.

Source: https://www.plotune.net/docs/workspace/recorder
