# Recording files

A tool to split a recording or a log set into pieces, or save one time range of it, as PLTX or in the format it came in.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Tools

## What it is for

 

Recording files cuts opened recordings into smaller files, or saves one time range of them as new files. It shows every opened file on its own lane, so you can see where each file sits in time and move a file that started at the wrong time. It is a  tool : a canvas that holds one full-size Recording files panel.

 

## Opening Recording files

 

- New canvas  (the  +  after the canvas tabs, or `Alt+N`), then  Recording files  under  Tools .
 
- Or in the command palette (`Ctrl+K`):  New tool: Recording files .

 

With nothing open, the panel is one large  + : click it to open files. The  +  in the panel bar opens more files later. Every format that opens as a source works: MF4, BLF, ASC, candump `.log`, CSV, MCAP and PLTX, and log sets ([Sources, files and decoders](https://www.plotune.net/docs/workspace/sources)).

 

## Lanes

 

Recording files with two CSV files on two lanes, the second shifted by 645.5 seconds, Vehicle speed drawn in each lane, and the range 733.7 s to 1,516.2 s framed across both lanes; From and To fields, PLTX and CSV, and Save.

 

- One lane per file , with its number and colour from Sources. The bar is where the file's data lies in time.
 
- Offset  at the right end of a lane: how far the file is moved from where it was placed.
 
- Drag a bar  sideways to move that file in time. The move is the same as the file's offset in its configuration window, so every panel shows the file at its new place.
 
- Snap:  when a dragged file comes within a few pixels of another file, its start snaps to that file's end (or its end to that file's start), so the two join end to end with no gap.
 
- Drag a bar onto another lane  to put both files on one lane, for example the parts of one long recording. Files on one lane never overlap: a file dropped on top of another moves to that file's nearest end. Drag a file below the last lane to give it a lane of its own again. This works the same for the files of a log set.
 
- The ruler  above the lanes shows clock time when the files state one, otherwise seconds.

 

## Time

 

The  Time  button shows how the lanes are placed:

 

- File start:  each file at the clock time its file states (the default when files state one).
 
- From 0:  every file starts at 0.
 
- Manual:  shown once a file is moved by hand.
 
- Clock signal:  shown when a log set is placed by a clock signal in its window; move or re-place it there.

 

Choose  File start  or  From 0  from the button to place all lanes again.

 

## Signal

 

The  Signal  button under the lane names draws a reference signal in every lane, to line the files up by it and to see where to cut. It lists only the signals that every open file has, with the same name and unit (signals already in a panel come first); you can also drag such a signal from  Variables  onto the lanes. Each lane draws its own file's values on one shared scale, so dragging a lane moves its drawing with it: drag until the shapes line up. In a narrow window the button sits next to  Time . It changes nothing in the files.

 

## Range

 

Drag anywhere under or between the bars to choose a range; a press on a bar moves the file instead. Or type it in  From  and  To : a clock time (`14:02:30`, `14:02:30.5`) or seconds (`95.5`). The fields take the value on `Enter` or when you leave them.

 

## Split

 

Split with Every set to 10 min: cut lines through both lanes and their Vehicle speed drawings.

 

- Click  under or between the bars to add a cut. Click a cut again to remove it.
 
- Every  cuts the whole time line into pieces of that many minutes.

 

## Output format

 

- PLTX  (the default) writes one file per piece with the signals of every lane, at the lanes' places in time, with their value names (such as 0 Off, 1 On) and the notes in that range. A CAN log needs a DBC for its signals: a log with none shows  Add DBC  on its lane.
 
- The input's own format  (the second option, named after it, or  Original  when the files differ) cuts each file as it is, record by record: nothing is decoded or rounded, and a CAN log needs no DBC. A piece that covers several files gives one file per lane, each in its own format; a PLTX file with signals and CAN frames has two lanes and gives one file. The cut file's start time is moved to its first kept record, so it opens at the right clock time.

 

A file name is the file's name and the piece's first and last time, for example `drive 09-12-00 to 09-19-30.mf4`.

 

## Saving

 

Save…  writes the files. While they are written, the progress shows next to  Cancel , which stops it; files already written stay. In the desktop application the files go where you choose in the save dialog; in a web browser they are downloads.

Source: https://www.plotune.net/docs/workspace/recording-files
