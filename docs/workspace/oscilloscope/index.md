# Oscilloscope

Signals over time in strips, with cursors, notes, zoom and a value column.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Oscilloscope shows signals over time. Signals sit in horizontal  strips  that share one time axis. A strip can hold several signals, with one value axis per unit or one per signal. Cursors read exact values, and the signal column lists every signal with its values at the cursors.

 

It works the same for live data from a device and for a log file. An Oscilloscope holds up to 25 signals.

 

An Oscilloscope with three strips: vehicle speed, engine torque and engine speed on two axes, and gear as a state bar. Two cursors A and C1 cross all strips, and the signal column on the right shows each signal's value at the cursors. Callouts mark the toolbar buttons and the signal column.

 

- Fit all  (`A`) shows the whole time range and fits every value axis.
 
- Zoom in  (`+`),  Zoom out  (`−`),  Fit time  (`X`) and  Fit values  (`Y`).
 
- Add note  (`T`) and  Copy image .
 
- Difference cursors  (`D`) shows the difference between two cursors.
 
- Add cursor  (`N`). Up to 4 cursors.
 
- Signal column  shows or hides the column on the right.
 
- More  has the other tools, described below.
 
- The signal column:  one row per signal, with its source number, unit and the value at each cursor.

 

In a narrow panel, the toolbar keeps the first buttons and moves the others into  More .

 

While the panel shows a live signal, the toolbar also has  Live  and  Freeze  (`Space` or `L`). Freeze stops the scrolling so you can look at the past while the data keeps arriving.

 

## Adding signals

 

- Drag signals from the Variables drawer onto a strip, or use  Add to…  and pick  Strip n ,  New strip  or  State bars . See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).
 
- An empty Oscilloscope shows a  Signals  button that opens the Variables drawer.

 

State bars  are thin rows below the strips for signals with two values, or with named values from a DBC value table, an A2L or an MF4 value-to-text table (a gear, a state). Such signals land there by themselves. Drag a state bar into a strip to draw it as a step line, and back below the strips to make it a bar again. At a cursor, the column shows the state name. A measured value whose table only names special values (Init, Error, Not available), or that has a unit, is drawn as a line in a strip. From an MF4, only integer signals with no unit (or `-`, `bit`) get names.

 

## The More menu

 

| Group | Items |
| --- | --- |
| Top | Save view as PLTX |
| View | Automatic range (R), Zoom tool (Z) or Pan tool (P), and Span while live with a live signal |
| Cursors and notes | Sample-wise cursors, Remove all cursors |
| Layout | Add strip, Equal heights, Legend, Value tags (each signal's value next to the active cursor), B−A column |
| Data | Download CSV of the view: the signals in view as a CSV file |

 

The buttons that a narrow panel hides are listed at the top of  More .

 

Span while live  sets how much time a live view shows: 10 s, 30 s, 1 min or 5 min.

 

Below the plot, the  overview  shows the whole time range with the visible part highlighted. With two or more sources, it has one thin lane per source in its colour, with its time offset written at the start.

 

## Saving the view

 

Save view as PLTX  in  More  writes a new file with what you see: the shown signals, calculated ones too, and the notes, over the visible time. It writes every sample in that time, not the drawn line. Hidden signals stay out. Files you opened do not change.

 

- With more files on the plot, their signals go into one file and keep their time offsets.
 
- With live data, the file holds what is visible when you choose the item. Live goes on.
 
- If samples of the visible time are missing, for example because the page no longer holds them, the signals are listed under  Incomplete  before you save.
 
- A log in BLF, ASC or candump format is saved this way, with the signals its DBC decodes.

 

## Notes

 

Add note  (`T`) puts a note at the active cursor. Without a cursor it goes to the mouse, or to now with live data. On a phone,  Add note  is in  More .

 

Notes are diamonds in the  Notes  lane under the plot, in the colour of their file. The lane is there only while there are notes to show. Point at a diamond, or tap near it, to read the note, edit it or delete it; click to keep the box open. Notes too close together share one diamond with their number beside it: zoom in to separate them.

 

- A note belongs to the file of the selected signal, or of the first signal when none is selected. With more files on the plot you can choose another in  Source . On a log set, it belongs to the file at that time. It shows in every Oscilloscope that shows this file, and moves with the file when you change its time offset.
 
- With live data, the note belongs to the live data and keeps its clock time.
 
- Notes are saved with the workspace, also while the file is not open. The file itself does not change. To get a file with the notes in it, use  Save as PLTX  ([Sources](https://www.plotune.net/docs/workspace/sources)) or  Save view as PLTX .
 
- A PLTX file can hold notes: they appear when you open it. Notes you edit or delete stay so when you open the file again.
 
- A file takes up to 200 notes of 500 characters each, and so does the live data.

 

### The Notes panel

 

The  Notes  panel lists the notes of every open file, and the live ones apart. Click a note to move the shared cursor to its time ([One cursor for several panels](https://www.plotune.net/docs/workspace/workspace)). To add one, choose the file, write the time and the note, and press `Enter`. A live note gets the time you send it.

 

## Large signals and zooming out

 

When a strip has more samples than it has pixels, each pixel column shows the lowest and the highest value in it, drawn as one solid band. The signal looks the same at every zoom: a band is never faded, and no average line is added. Where the data has a gap, the line has a gap too.

 

Large logs are read in parts. When you zoom out over a large log, the Oscilloscope first fills the whole view coarsely, then draws it exactly. After a fast zoom or scroll, the exact picture follows as soon as the view stops moving.

 

## Signal and strip menus

 

Right-click a signal row in the signal column, or select it and press `Enter`:

 

| Item | Key | What it does |
| --- | --- | --- |
| Fit values |  | Fits the value axis to this signal |
| Own axis | O | Gives the signal its own value axis |
| Share axis | S | Puts the chosen curves on one axis, also when their units differ. |
| Colour and line… | C | Colour, width and style of the line |
| Hide curve / Show curve | Space | Hides the line but keeps the row |
| Move to… | M | Another strip, a new strip, or the state bars |
| Remove | Delete | Removes the signal from this Oscilloscope |

 

Right-click a strip for  Axes by unit ,  Each its own axis ,  Split strip by unit ,  Fit values ,  Add strip above ,  Add strip below ,  Move up ,  Move down  and  Remove strip . Right-click a cursor for  Remove cursor  and  Make difference cursor .

 

To move one cursor together with a Map, Video or Values panel, link the panels ([One cursor for several panels](https://www.plotune.net/docs/workspace/workspace)). The shared cursor has a link sign on its flag.

 

## Cursors and zoom with the mouse

 

| Action | Result |
| --- | --- |
| Wheel | Zooms time |
| Shift + wheel | Pans time |
| Wheel over a value axis | Zooms that axis |
| Right-drag, or drag with the zoom tool | Zooms into the box you draw. Shift swaps between the pan and zoom tools. |
| Double-click the plot | Places cursor A, then B |
| Double-click a value axis | Opens its range, to type the limits |
| Alt + drag a source's lane in the overview | Shifts that source's time offset in steps of 0.1 s (Shift: 1 ms) |

 

## Keyboard

 

Click the plot first. On a Mac, press `⌘` for `Ctrl`.

 

| Key | Action |
| --- | --- |
| ← → | Move the active cursor; pan when there is no cursor. Shift moves 10 times further. |
| Home / End | Go to the start or end |
| PgUp / PgDn | Pan by a page |
| + / − | Zoom time in and out |
| Alt+↑ / Alt+↓ | Focus the strip above or below |
| ↑ / ↓ | Zoom the focused strip's value axis. Shift pans it. |
| A | Fit all |
| X / Y | Fit time / fit values |
| R | Automatic range |
| P / Z | Pan tool / zoom tool |
| N | Add a cursor |
| C or Ctrl+1 | Make the next cursor active |
| Delete | Remove the active cursor |
| D | Difference cursors |
| T | Add a note |

 

In the signal column: `↑` `↓` move between rows, `Home` and `End` go to the first and last, `Space` hides or shows the curve, `Enter` or the menu key opens the row menu, `Delete` removes the signal, and `S`, `O`, `C` and `M` are the menu items above.

Source: https://www.plotune.net/docs/workspace/oscilloscope
