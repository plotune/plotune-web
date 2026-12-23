# Values

Latest value, minimum, maximum, mean and standard deviation of chosen signals.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

Values shows numbers instead of a plot. For each signal you add, it shows the  latest  value, the  minimum , the  maximum , the  mean  and the  standard deviation .

 

- For a log file, the numbers cover the whole recording.
 
- For a live source, they cover the time since the capture started, or since you last pressed  Reset live values .

 

A Values panel with five signals of [1] wltc-drive: fuel rate, vehicle speed, engine speed, engine torque and coolant temperature, with columns Unit, Latest, Min, Max, Mean and Std dev.

 

- Add signals  opens the Variables drawer.
 
- More  has  Add signals ,  Reset live values  and  Remove all signals .
 
- The columns:  Latest, Min, Max, Mean and Std dev, after the signal's unit.

 

In a narrow panel, each signal takes two lines: the latest value on the first, the other figures below it.

 

To read the values at a cursor instead of the latest ones, link the panel to an Oscilloscope, Map or Video ([One cursor for several panels](https://www.plotune.net/docs/workspace/workspace)). The column is then called  At cursor .

 

When the files or live data of its signals have [notes](https://www.plotune.net/docs/workspace/oscilloscope), a  Notes  row on top shows the latest one at or before the cursor, or the last one without a cursor.

 

## Adding signals

 

- Drag signals from the Variables drawer onto the panel.
 
- Or select them in the drawer, press  Add to…  and choose  Values . See [Variables and adding signals](https://www.plotune.net/docs/workspace/variables).
 
- An empty Values panel has a  Signals  button that opens the drawer.

 

## Toolbar

 

| Button | What it does |
| --- | --- |
| Reset live values | Starts the figures again from now. Shown while a live source is in the panel. |
| Add signals | Opens the Variables drawer |
| More | Add signals, Reset live values, Remove all signals |

 

The standard deviation is the population standard deviation of the samples.

Source: https://www.plotune.net/docs/workspace/values
