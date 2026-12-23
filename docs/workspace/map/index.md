# Map

A track from a latitude and a longitude signal, coloured by a third signal, with optional map tiles.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Map draws a track from a  latitude  and a  longitude  signal of one source, for example from a GPS logger in a CSV or a GNSS decoder on a serial port. A third signal can colour the track, for example the vehicle speed.

 

The Map works offline. It shows no map tiles until you turn them on, so no position data leaves your computer by default.

 

A Map panel with a closed loop track coloured by vehicle speed on a plain grid. On the right, the Position slots Latitude GPS_Lat and Longitude GPS_Lon, and the Colour slot VehSpd in km/h with a scale from 4.0 to 106.0.

 

- Map tiles  turns map tiles on or off.
 
- Fit  (`F`) fits the whole track into the panel.
 
- More  has  Position column ,  Place track cursor  or  Remove track cursor ,  Fit  and  Map tiles .
 
- Position slots:  Latitude and Longitude.
 
- Colour slot  and the colour scale of the track.

 

## Adding signals

 

Drag a signal onto a slot, or select it in the Variables drawer and use  Add to…  with  Latitude ,  Longitude  or  Colour . Latitude and longitude must come from the same source.

 

Signals dropped on the map area, or several at once, wait in a list under the slots, each with a  Latitude / Longitude  choice. Nothing is drawn until both slots are filled. Right-click a slot for  Swap Latitude and Longitude  and  Remove .

 

The track starts at a ring and ends at a square. With a live source, the newest fixes are drawn as dots, the newest one filled.

 

## Map tiles

 

The first press on  Map tiles  asks first. You choose  OpenStreetMap  or a  Custom XYZ  tile server with its attribution, and the dialog says what is sent to the tile server. Nothing is loaded until you confirm with  Load tiles . The choice is saved with the panel. A workspace saved by someone else opens with tiles off and asks again.  Turn tiles off  returns to the plain grid.

 

## Track cursor and hover

 

- Click the track to place the track cursor on the nearest sample, or use  More → Place track cursor . Drag it along the track.
 
- To move the track cursor together with other panels, link the panels ([One cursor for several panels](https://www.plotune.net/docs/workspace/workspace)).
 
- Hovering shows the nearest sample: time, latitude, longitude and the colour value.

 

| Key | Action |
| --- | --- |
| ← → | Move the track cursor by one sample. Shift moves by 1 s. |
| Esc | Remove the track cursor |
| F | Fit |

Source: https://www.plotune.net/docs/workspace/map
