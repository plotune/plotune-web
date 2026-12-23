# Video

A video file played in step with the workspace time, with a time offset and signal overlays.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Video panel plays a video file next to your signals, for example a dashcam recording of a test drive. The video is a source with its own number and a time offset, so its frames line up with the data. An overlay can show signal values at the frame you see.

 

Playing the video moves nothing else. The panel has its own position, and it shows the workspace time of each frame so you can compare it with the other panels.

 

## Opening a video

 

- Add source → Open file…  (`Ctrl+O`) and pick a video: `.mp4`, `.m4v`, `.webm`, `.mov` or `.mkv`.
 
- Or drop the video file on the canvas, the Sources drawer or a Video panel.
 
- An empty Video panel offers the open video sources and  Open file .
 
- To show an open video in a panel, select its row in Sources and use  Add to  (`Enter`), or drag the row onto the panel.

 

The file is read on your computer and never uploaded.

 

Bridge Web:  where the browser supports it, Bridge Web remembers the file in this browser. After a reload the video is not open; press  Reopen  in the panel and allow the browser to read it. Otherwise use  Locate  to pick the file again. A file that the browser cannot decode opens with its facts but without a picture.

 

The Plotune Desktop Application  opens the video from its saved path when the workspace opens. If the file has moved, the panel says  Not found  and offers  Locate .

 

## The panel

 

- Title row:  the source number and file name, a speed chip while the speed is not 1x (click it to go back to 1x),  Time offset ,  Add signals  and  More .
 
- Frame area:  the frame at the current position. Click it to play or pause. The wheel steps one frame.
 
- Transport:   Play  or  Pause ,  Previous frame  and  Next frame , the  Position  slider, and the position and length. Hovering the slider shows the workspace time.

 

More  has  Speed  (0.25x, 0.5x, 1x, 1.5x, 2x, 4x),  Overlay corner ,  Copy workspace time  and  Show source .

 

## Lining up video and data

 

The time offset is the same for every Video panel that shows the source.

 

- Step to a frame where something happens that the data also shows: the car stops, a brake light comes on, a gear change.
 
- Read the time of that moment in another panel, for example at an Oscilloscope cursor.
 
- Press  Time offset  (`O`). The window shows  This frame , the  Workspace time  and the  Offset .
 
- Type the workspace time you read. The offset follows. Or adjust the offset one frame at a time (`Alt+←` and `Alt+→`).
 
- Press  Apply .  Reset  sets the offset back to 0.

 

You can also set it from the video's right-click menu in Sources ( Time offset ).

 

Once they are lined up, link the panels ([One cursor for several panels](https://www.plotune.net/docs/workspace/workspace)) and the video, plots and map show the same moment.

 

## The values overlay

 

Drop signals on the frame, or use  Add signals . A box in a corner of the frame shows the workspace time of the frame and, for each signal, its value at that time. Each signal's own source offset is used. Outside a signal's recording, the value reads `—`. The overlay holds up to 8 signals. Choose its corner in  More → Overlay corner . To remove a signal, press `Tab` to reach its row and press `Delete`.

 

## Keys

 

| Key | Action |
| --- | --- |
| Space | Play or pause |
| , / . | One frame back / forward |
| Shift+← / Shift+→ | 1 s back / forward |
| PgUp / PgDn | 10 s back / forward |
| Home / End | First / last frame |
| [ / ] | Slower / faster |
| G | Go to a workspace time |
| O | Time offset |
| Alt+← / Alt+→ | Offset by one frame |

Source: https://www.plotune.net/docs/workspace/video
