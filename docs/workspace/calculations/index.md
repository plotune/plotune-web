# Calculations

New signals computed from other signals: the Calculations drawer, the calculation panel and the workflow from inputs to saved outputs.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Calculations

## What a calculation is

 

A calculation makes new signals from signals you already have. You write short lines of code such as `Power = PackVoltage * PackCurrent / 1000`, and each `Name = …` line becomes an output signal. Outputs appear in the Variables drawer with an  ƒ  badge and can be added to any panel, like any other signal.

 

Calculations work on log files and on live data. They are saved with the workspace: the code, the inputs, the rate and the units. The results are not saved; they are calculated again when the workspace opens.

 

The language is a small part of Lua. You do not need to know Lua: [Calculation language and functions](https://www.plotune.net/docs/workspace/calculation-reference) has everything a calculation can use.

 

## The Calculations drawer

 

The Calculations drawer with one calculation, Electrical power, marked with a green dot. Under it, its source [1] ev-drive and its three outputs Power in kW, Energy in kWh and Smooth in kW.

 

- New calculation  ( + ) makes a calculation and opens its panel.
 
- Search calculations.
 
- A calculation  with its state dot, its source, and its outputs with their units. Click it to open its panel.
 
- Calculations  in the left rail opens the drawer.

 

The state dot is green when the calculation runs, red when it has an error, and amber while it waits for a missing input or source. The rail's  ƒ  chip shows the same colours.

 

Each calculation's  More  menu has  Rename… ,  Duplicate  and  Delete ; right-click a calculation in the Variables drawer for the same menu. Closing a calculation's panel does not delete it. Deleting a calculation closes its panels; the message offers  Undo .

 

## Making a calculation

 

You can start a calculation in three ways:  New calculation  in the drawer,  New calculation  in the command palette, or a  Calculation  panel from the panel gallery. Each one makes a new calculation and opens its panel.

 

The calculation panel Electrical power, docked. From is [1] ev-drive, Rate is PackVoltage at 50 Hz, the inputs are PackVoltage and PackCurrent. The code has a comment, a local value p and three outputs Power, Energy and Smooth. The Outputs table shows each output with its unit and a small preview plot.

 

- Title:  the calculation's name. Rename the panel (`F2`, or the tab's  Rename… ) to rename the calculation.
 
- From:  the source all inputs are read from.
 
- Rate:  what drives the calculation.
 
- Inputs:  one chip per input.  +  ( Add input ) opens a signal picker.
 
- Code:  one assignment per line.
 
- Outputs:  each output with its unit and a preview of the whole run.
 
- Unit:  click it to type the unit.

 

### Step by step

 

- Add inputs.  Drag a signal from the Variables drawer onto the code. It becomes an input, and its name is typed where you dropped it. The first input also sets  From  to its source.
 
- Write the code.  One assignment per line. `Name = expression` makes an output called `Name`. `local x = expression` makes a temporary value that is not an output. Completion offers the inputs and the functions as you type.
 
- Save.  Press `Ctrl+S`, or the  Save  icon. The calculation runs and the outputs appear.
 
- Set the units.  Click an output's unit and type it (up to 16 characters). `Enter` keeps it, `Esc` cancels. The unit is filled in for you only when the output is one input multiplied or divided by a plain number; otherwise you type it.
 
- Use the outputs.  Find them in the Variables drawer and add them to an Oscilloscope, Values, XY or Map panel.

 

### Inputs

 

Click an input chip to edit it:

 

- Name  is the name used in the code. By default it is the signal's name. Characters other than letters, digits and `_` become `_`, and a name that starts with a digit gets a `_` in front. Renaming it changes every use in the code.
 
- Signal  is the signal it reads. When the name and the signal differ, the chip shows both.
 
- Remove input  removes it.

 

Inputs come from the  From  source, except outputs of other calculations (see Chaining below). To run the same calculation on another file, pick that file in  From : the list shows each open source with how many of the inputs it has. Inputs are matched by signal name. An input that is not found turns red and offers  Replace ; only the outputs that use it stop.

 

### Rate

 

The calculation runs once per sample of the  Rate  input, which is the first input you added unless you change it. The other inputs give their latest value at that moment.  Rate  can also be a fixed rate: 1, 10, 100 or 1000 Hz.

 

## Saving, errors and waiting

 

The calculation panel with an unsaved change: a dot after the title and a Save icon among the tools. Line 6 of the code is highlighted in red, and the problems line at the bottom says Line 6, maximum is not a helper.

 

- •  after the title: the code has changes that are not saved yet.
 
- Save  (`Ctrl+S`), shown only while there are unsaved changes.
 
- The line with the error  is highlighted.
 
- The problems line  says which line and what is wrong, in plain words.

 

- The outputs always come from the last saved code. Unsaved changes stay in the panel but are not saved with the workspace.  Closing the panel discards them.
 
- An error stops every output of the calculation. Fix the line and save again.
 
- A calculation  waits  (amber,  Waiting ) when its source is closed, and shows how many inputs are missing when inputs are not found.  From  never switches by itself, and calculations are never deleted by themselves.
 
- Beside the title, the panel shows the state when there is one:  Error ,  Calculating  with the progress, the number of missing inputs, or  Waiting .

 

## Long files and live sources

 

- Long files:  the calculation runs in the background. The drawer shows its progress, and panels draw the outputs as they are calculated.
 
- Live sources:  the code runs on each new sample. The dot is green, as for live sources.

 

## Using outputs elsewhere

 

- Outputs are listed in the Variables drawer under their calculation, with an  ƒ  badge instead of a source number.
 
- In the Oscilloscope's signal column, an output carries the  ƒ  badge. While its calculation has an error or waits, an alert replaces the ƒ, red or amber, with the reason in its tooltip.
 
- Chaining:  an output of one calculation can be an input of another. Drag it onto the other calculation's code. It runs after the calculation it reads. Calculations that read each other in a circle are an error, on each of them.

Source: https://www.plotune.net/docs/workspace/calculations
