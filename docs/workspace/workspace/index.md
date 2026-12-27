# The workspace

Canvases, floating and docked panels, the panel title bar, the left rail and its drawers, and the command palette.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## The window at a glance

 

The workspace with a docked Oscilloscope showing vehicle speed and engine speed, and a Values panel beside it. Numbered callouts mark the canvas tab, the arrange buttons, Add panel, Search, Start capture, the left rail buttons, Add source, the source chip and the workspace menu.

 

- Canvas tabs.  Each canvas is a separate page of panels.  +  makes a new canvas.
 
- Arrange panels.   Float panels  lets panels float as windows;  Tile panels  docks them side by side.
 
- Add panel  opens the panel gallery.
 
- Search  (`Ctrl+K`) opens the command palette.
 
- Start capture  starts the capture on the connected devices and live sources. While a capture runs it becomes  Stop capture , and the time since the start is shown beside it.
 
- Drawers  of the left rail:  Sources ,  Variables  and  Calculations .
 
- Add source  opens files and adds devices and other live sources.
 
- Source chips.  One chip per source, with its number and colour. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Workspace menu.  Rename, create, open and duplicate workspaces.

 

Before the arrange buttons,  Save workspace to file  and  Open workspace file  save the workspace as a file and open one. At the right end of the top bar is  Sign in , or your account once you are signed in. While anything sends (a Generator item, tester present, a Route), the top bar also shows  ↑ n sending . To record, add a [Recorder](https://www.plotune.net/docs/workspace/recorder) panel.

 

On a Mac, press `⌘` wherever these pages say `Ctrl`.

 

## Canvases

 

A workspace has one or more canvases. Each canvas has its own panels and its own layout.

 

- New canvas:  the  +  after the tabs, or `Alt+N`. The dialog offers layouts and, under  Tools , tools such as the [DBC Editor](https://www.plotune.net/docs/workspace/dbc-editor), [ODX Explorer](https://www.plotune.net/docs/workspace/odx-explorer), [Recording files](https://www.plotune.net/docs/workspace/recording-files) and [CAN Test Runner](https://www.plotune.net/docs/workspace/can-test-runner): a tool fills the new canvas with one panel.
 
- Switch canvas:  click its tab, or press `Alt+1` to `Alt+9`.
 
- Rename or duplicate:  use the command palette ( Rename this canvas… ,  Duplicate this canvas ).

 

## Floating and docked panels

 

A canvas is in one of two modes. Switch with the two  Arrange panels  buttons in the top bar, or with  Float all panels  and  Dock all panels  in the command palette.

 

- Float.  Each panel is a window that you can move, resize, collapse and overlap. Drag the title bar to move a window. Double-click the title bar to collapse or expand it.
 
- Dock.  Panels fill the canvas in groups. A group shows its panels as tabs. Drag the dividers between groups to resize them.

 

A single panel can also leave the layout:  Dock  a floating window, or  Float  a docked tab.

 

## Adding a panel

 

There are four ways:

 

- Add panel  in the top bar (or `Alt+P`) opens the gallery.
 
- In the command palette, type the panel name:  Add panel: Oscilloscope ,  Add panel: Trace  and so on.
 
- On an empty canvas, pick one of the starters:  Trace ,  Oscilloscope ,  Diagnostics ,  Calibration , or  More  for the gallery.
 
- Right-click an empty part of the canvas and pick a panel under  Add panel . The panel opens as a window where you clicked. An  Extensions  entry lists the panels of connected extensions.

 

The Add a panel dialog with thirteen panels: Trace, Oscilloscope, Terminal, Video, Map, Generator, Diagnostics, Calibration, Values, Recorder, Route, XY and Calculation.

 

The gallery offers these panels. Each has its own page:

 

| Panel | Use it for |
| --- | --- |
| Trace | CAN frames by time, by identifier or as ISO-TP messages |
| Oscilloscope | Signals over time, with cursors |
| Terminal | Serial traffic as text or hex, and sending commands |
| Video | A video file in step with the signals |
| Map | A GPS track |
| Generator | Sending CAN frames, DBC messages and serial commands |
| Diagnostics | UDS requests to an ECU |
| Calibration | XCP calibration with an A2L |
| Values | Latest, minimum, maximum, mean and standard deviation |
| Notes | The notes of open files and of live data |
| Recorder | Recording live signals or CAN frames to a file |
| Route | Sending live signals, or events, to an extension |
| XY | One signal against others |
| Calculation | A new calculation and its editor |

 

When a connected extension offers panels of its own, the gallery lists them too, under the extension's name. See [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions).

 

A new panel is empty. Opening a file never adds signals to a panel by itself: you choose them. See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).

 

## The panel title bar

 

A floating Oscilloscope window with its title menu open: Bring to front, Collapse, Maximize, Full screen, Move, Resize, Dock, Rename and Close Oscilloscope. Callouts mark the title, the panel tools and the window buttons.

 

- Title.  Right-click it, or focus it and press the menu key, for the window menu:  Bring to front ,  Collapse ,  Maximize ,  Full screen  (panels that have it),  Move  (`M`),  Resize  (`R`),  Dock ,  Rename…  (`F2`) and  Close  (`Delete`).
 
- Panel tools.  Each panel's own buttons. They are described on each panel's page.
 
- Collapse  shows only the title bar.
 
- Maximize  fills the canvas. `Esc` restores it.
 
- Dock  moves the window into the docked layout.
 
- Close  removes the panel.

 

With the title focused, `M` starts moving and `R` starts resizing. The arrow keys move or resize, `Shift` makes the steps small, `Enter` keeps the result and `Esc` cancels.

 

A docked panel shows the same tools in its tab row. Right-click a tab for  Rename… ,  Split right ,  Split down ,  Maximize  (`Esc` restores),  Float  and  Close . The group's own buttons are  Float ,  Maximize this group  and  Full screen . With a tab focused, the arrow keys switch tabs and `Delete` closes the panel.

 

To move between windows, use  Next window  (`Alt+]`) and  Previous window  (`Alt+[`) in the command palette.  Expand all windows  expands collapsed windows.

 

## One cursor for several panels

 

The Oscilloscope, Video, Map, Values and Notes panels have a link button ( Shared cursor ) in their title bar. Press it on each panel that should show the same moment.

 

- Move the cursor in any linked panel, or play the video, and the other linked panels follow. Each source's time offset is used.
 
- The first panel you link brings its time. The next ones take it.
 
- With live data the shared cursor stays at the newest values. Pick an earlier moment and a linked Oscilloscope freezes there. Its  Live  button brings all linked panels back to now.
 
- Press the button again to unlink a panel. The links and the time are saved with the workspace.

 

Each canvas has its own shared cursor. Panels that you don't link keep their own time.

 

## The left rail and its drawers

 

The left rail is always visible. Its buttons open three drawers:

 

- Sources:  the open files and devices, with their channels and decoders. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Variables:  every signal of every source, to search and to add to panels. See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).
 
- Calculations:  your calculations and their outputs. See [Calculations](https://www.plotune.net/docs/workspace/calculations).

 

`Ctrl+B` shows or hides the Sources drawer. `Shift+Ctrl+F` opens Variables with its search field. The drawer's  «  button ( Collapse ), or `Esc`, collapses it back to the rail.

 

Below the drawer buttons, the rail has  Add source  and one chip per source. A calculation's chip shows  ƒ . At the foot of the rail is the workspace menu.

 

## The command palette

 

The Commands dialog with a search field and a list of commands: Go to canvas, New canvas, Rename this canvas, Duplicate this canvas, Add panel and Add panel entries for each panel type, with their shortcuts.

 

Press `Ctrl+K`, or click  Search  in the top bar. Type part of a command and press `Enter`.

 

| Command | Shortcut |
| --- | --- |
| Go to canvas: name | Alt+1 to Alt+9 |
| New canvas… | Alt+N |
| Rename this canvas… / Duplicate this canvas |  |
| Add panel… | Alt+P |
| Add panel: panel name |  |
| Add panel: extension › panel (when an extension offers panels) |  |
| Float all panels / Dock all panels |  |
| Save workspace to file / Open workspace file… |  |
| Next window / Previous window | Alt+] / Alt+[ |
| Expand all windows |  |
| Show or hide sources | Ctrl+B |
| Find variable | Shift+Ctrl+F |
| Show calculations / New calculation |  |
| Add source… / Add a device |  |
| Open a log or CSV file to analyse… | Ctrl+O |
| Serial decoders… |  |
| Start capture / Stop capture on all devices |  |

Source: https://www.plotune.net/docs/workspace/workspace
