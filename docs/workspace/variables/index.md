# Variables and adding signals

Finding a signal in the Variables drawer and putting it into a panel by dragging or with Add to.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## The Variables drawer

 

The Variables drawer lists every signal of every open source: decoded CAN signals, file columns, serial decoder fields, values of network sources and extensions, and calculation outputs. Open it from the left rail, or with  Find variable  (`Shift+Ctrl+F`).

 

The Variables drawer searching for temp: five temperature signals of [1] wltc-drive, two of them selected. At the bottom, 2 selected and the Add to button, with its menu open: Oscilloscope with Strip 1, New strip and State bars, then Values.

 

- Search variables.  Type part of a name. The count below shows how many signals match.
 
- Selected rows.  Click a row to select it. `Ctrl`-click adds more rows to the selection.
 
- Add to…  shows how many signals are selected and opens the menu of places.
 
- The Add to menu  lists the panels of the current canvas and where each one can take the signals.

 

Above the list:

 

- Group: Message  groups CAN signals under their message. You can change the grouping here.
 
- All sources  filters the list to one source.

 

Each signal shows its unit. A mark beside a signal tells you it is already plotted: a filled dot means it is on this canvas, a ring means it is on another canvas.

 

### Keys in the drawer

 

| Key | Action |
| --- | --- |
| Ctrl+F or / | Go to the search field |
| Esc | Clear the search; press again to collapse the drawer |
| ↑ ↓ | Move through the list |
| Enter or A | Open Add to… for the selected signals |

 

## Adding signals to a panel

 

There are two ways, and both do the same thing.

 

Double-click.  Double-click a signal to plot it in the Oscilloscope in front, or in a new one if the canvas has none.

 

Drag.  Drag one or more selected signals from the drawer and drop them on a panel. Where you drop matters: on a strip of an Oscilloscope, on a slot of a Map, on the code of a calculation, which makes the signal an input, or on a zone of an extension panel.

 

Add to….  Select the signals, then press  Add to…  (or `Enter`) and pick a place:

 

| Panel | Places in the menu |
| --- | --- |
| Oscilloscope | Strip 1, Strip 2 … , New strip, State bars |
| Values | Values |
| XY | XY. You then choose X or Y in the panel. |
| Map | Latitude, Longitude, Colour |
| Recorder | The Recorder's title. Live signals only. |
| Route | The Route's title. Live signals only. |

 

When the canvas has no panel that can take the signals, add one first. See [The workspace](https://www.plotune.net/docs/workspace/workspace). A place that cannot take the selected signals is greyed out with the reason, for example  Live signals only  for a Recorder when the signals come from a log file.

 

## Signals from several sources

 

A panel can show signals from different sources together. Each signal carries its source number, so `[1] Vehicle speed` and `[2] Vehicle speed` stay apart. Each source's time offset is applied, so the signals line up on one time axis.

Source: https://www.plotune.net/docs/workspace/variables
