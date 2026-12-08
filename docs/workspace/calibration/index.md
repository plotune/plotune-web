# Calibration

XCP calibration of characteristics from an A2L, online on an ECU or offline on a HEX or S-record image.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

Calibration reads and writes the characteristics of an A2L file: single values, value blocks, curves and maps. It works in two ways:

 

- Online,  on an ECU over XCP on CAN, through a connected device.
 
- Offline,  on a memory image: an A2L with its Intel HEX or Motorola S-record file. Open it with  Add source → Open calibration image… .

 

## Setting up the connection

 

The A2L and the XCP settings of a device are on the  XCP  tab of its configuration window. In the panel:

 

- Pick the connection in the  XCP chip . It lists each source with its number, A2L and channel. A new panel has no connection until you pick one.
 
- Press  Connect .

 

The gear ( XCP settings ) opens the XCP tab of that source.

 

Below the title row, the status strip shows the XCP state, the protection state with  Unlock , the active page, the EPK of the A2L (marked when the ECU's identification differs), and the key function's file name.

 

## The panel

 

- Browser  (wide panels): search over names, long names and addresses, the filters  All ,  Watched  and  Differs , and the A2L's FUNCTION folders. More can switch the folders to GROUP.
 
- Watch list:  named lists of the characteristics you work on.  Add characteristic  opens a finder over the A2L. A single value has its field in the row; curves, maps and blocks open the editor.
 
- Editor:  shown while an item is selected. `Esc` closes it.

 

On narrow panels, the browser is hidden and the editor replaces the list, with a way back.

 

## Writing values

 

- Type a new value and press `Enter`. Every write is read back from the ECU. The value stays marked until the read-back matches; a mismatch shows  Read back  with the value the ECU holds.
 
- Undo:  `Ctrl+Z` undoes the newest write; the row's undo icon undoes that characteristic's last write.
 
- Curves:  drag points up or down, or edit the table. One write on release; `Esc` cancels.
 
- Maps:  select cells and type an expression in the one field: `n` sets, `+n`, `-n`, `*n` and `/n` change. A preview shows the result before it is written. The values are rounded to the raw step and checked against the limits; if any cell fails, nothing is written. An optional 3-D view is in  View .
 
- The  operating point  of a curve or map is outlined while its editor is open, when the A2L names an input measurement.

 

Nothing is written while the page is locked, on the reference page, or while another write is on the bus.

 

## Pages, comparison and datasets

 

The  Working / Reference  switch sets the page of segment 0.  More  has:

 

| Item | What it does |
| --- | --- |
| Store in ECU | Asks the ECU to store the calibration |
| Copy working → reference | Copies the working page to the reference page |
| Freeze segment 0 | Freezes the segment |
| Differences | Compares with the reference page, or with a dataset file (Compare with file…) |
| Export DCM… | Writes the watch list's values as a DCM dataset |
| Import DCM… | Reads a DCM dataset, previews the changes and writes them |
| Reset all to reference | Writes the reference values of the watch list back to the working page |
| XCP settings | Opens the XCP tab of the source |

 

Store, Copy, Freeze, Import and Reset carry a  ◆ : press a second time within 4 seconds to run them. Page actions are offered only when the A2L and the ECU support them.

 

Differences  shows the other value in each differing cell and dims the rest. A grey dot marks a characteristic that differs, in the browser and in the watch list.

 

## Security access

 

When the ECU's calibration resource is locked, unlock it with a  key function  in JavaScript, set on the XCP tab. It runs in an isolated sandbox with no network access. With  Unlock on connect , it runs when you press Connect; otherwise press  Unlock . It never runs by itself on a reload or a reconnect.

 

## Offline images

 

Open calibration image…  opens an A2L with its Intel HEX or S-record file. The file is checked line by line; a file with errors is not opened, and the message names the first error.

 

- The same panel edits the image. Characteristics whose bytes the image does not hold show `—` and are counted when the image opens.
 
- Export DCM…  writes the values as a dataset.
 
- When the modified image is written back, only the data records whose bytes changed are rewritten. Everything else in the file stays as it was. An edit never adds bytes the file did not hold.
 
- The EPK in the image is compared with the A2L's.

 

Measurement polling for the operating point counts as sending: it appears in the top bar's  ↑ n sending , and  Stop all  (`Ctrl+.`) stops it.

Source: https://www.plotune.net/docs/workspace/calibration
