# Route

Live signals or events sent to an extension, at a chosen rate or when a trigger becomes true.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

Route sends live signals from the workspace to an extension: for example, the measured speed to an extension that controls a test bench, or an event to an extension that logs it. It works in two modes:

 

- Live:  sends the chosen signals continuously, at a rate you choose.
 
- Events:  watches trigger signals and sends an event each time a trigger becomes true.

 

Route needs a connected extension that accepts signals. See [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions). Nothing is sent until you press  Start , and nothing that Route sends is kept in the workspace.

 

A Route panel in Live mode with the target extension Lab bench chosen, the rate set to 10 Hz, and three live signals grouped under their source with their latest values.

 

- Target:  the extension to send to.
 
- Mode:   Live  or  Events .
 
- Start , and  Stop  while it runs. While it runs, the panel shows the time since the start, and in Events mode how many events were sent.
 
- Rate  (Live mode).
 
- The signals , grouped by source and message, with their latest values.

 

## Adding signals

 

Drag live signals from the Variables drawer onto the panel, or select them and use  Add to…  with the Route's name. Only live signals can be routed: signals of a log file say  Live signals only . Right-click a signal for  Pace by  and  Remove , or a source or message for  Remove .  More → Remove all signals  empties the list.

 

While Route runs, its target, mode, rate and signals are locked.

 

## Live mode

 

Rate  sets how often the signals are sent:

 

- All samples  sends every sample as it arrives.
 
- 1 kHz ,  100 Hz ,  10 Hz  or  1 Hz  sends the latest value of each signal at that rate.
 
- Pace by  a signal (in the signal's right-click menu) sends whenever that signal has a new sample.

 

## Events mode

 

- Choose  Events . When the target accepts only events, Route switches to Events by itself.
 
- Press  Add event  ( + ). Name the event, and drop a trigger signal on it, or pick one from its list.
 
- Press  Start .

 

An event is sent each time its trigger changes from 0 to any other value. A trigger that stays silent for a while counts as 0, so its next value is a new event. Right-click an event for  Rename  and  Remove . A Route holds up to 64 events.

 

## Signal zones of extension panels

 

When you drop a signal on a zone of an extension panel, that route is listed in Route panels too, read-only. Change it on the zone itself. See [Extensions and extension panels](https://www.plotune.net/docs/workspace/extensions).

Source: https://www.plotune.net/docs/workspace/route
