# Recording files

A tool to split a recording or a log set into pieces, or save one time range of it, as PLTX or in the format it came in.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Tools

## What it is for

 

Recording files cuts an opened recording into smaller files, or saves one time range of it as a new file. It works on any recording that is open as a source, and on a log set ([Sources, files and decoders](https://www.plotune.net/docs/workspace/sources)): a set is saved as one recording, so a range that spans two files of the set becomes one file. It is a  tool : a canvas that holds one full-size Recording files panel.

 

## Opening Recording files

 

- New canvas  (the  +  after the canvas tabs, or `Alt+N`), then  Recording files  under  Tools .
 
- Or in the command palette (`Ctrl+K`):  New tool: Recording files .

 

Open the recording first. With no recording open, the panel is empty.

 

## The time line

 

Recording files with a log set of three MF4 files open: the recording select, Split and Export range, PLTX and Same as input; the time line with one coloured bar per file and the range 09:12:00.0 to 09:19:30.0 (7:30) framed across the second and third file; VehicleSpeed drawn under it with the range shaded; From and To fields and Save.

 

- Recording:  the opened recordings and log sets, log sets first.
 
- Split  or  Export range.
 
- PLTX  or  Same as input  (see Output format below).
 
- The time line.  One bar for a recording, one bar per file for a log set, placed at its start. The recording's first and last time are under its ends.
 
- Signal:  pick any signal of the recording to draw it under the time line, so you can see where to cut. It changes nothing in the files.

 

Times are shown as the file wrote them. A recording with no start time shows seconds.

 

## Export range

 

Drag on the time line to choose a range, or type it in  From  and  To : a clock time (`14:02:30`, `14:02:30.5`) or seconds from the start (`95.5`). The fields take the value on `Enter` or when you leave them. The range and its length show above the drawn signal.

 

Save…  writes every signal of the recording between From and To into one file.

 

## Split

 

Split with Every set to 10 min: two cut lines on the time line and through VehicleSpeed, 3 pieces, and Save 3 files.

 

- Click  the time line to add a cut. Click a cut again to remove it.
 
- Every  cuts the whole recording into pieces of that many minutes.
 
- Clear cuts  removes all cuts.

 

Save N files…  writes one file per piece.

 

## Output format

 

- PLTX  is the default and works for every recording.
 
- Same as input  writes the format the recording came in. MF4 and PLTX recordings can be written as they came; for other recordings, and for a log set of mixed formats, only PLTX is offered. An MF4 output keeps the units and the value names (such as `0 Off`, `1 Ready`).

 

A file name is the recording's name and the piece's first and last time, for example `drive 09-12-00 to 09-19-30.pltx`.

 

## Saving

 

While the files are written, the panel bar shows the progress and  Cancel  stops it; files already written stay. When it is done, a message says how many files were saved. In the desktop application the files go where you choose in the save dialog; in a web browser they are downloads.

Source: https://www.plotune.net/docs/workspace/recording-files
