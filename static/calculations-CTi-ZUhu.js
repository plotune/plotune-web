import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What a calculation is`}),`
`,(0,n.jsxs)(r.p,{children:[`A calculation makes new signals from signals you already have. You write short lines of code such as `,(0,n.jsx)(r.code,{children:`Power = PackVoltage * PackCurrent / 1000`}),`, and each `,(0,n.jsx)(r.code,{children:`Name = …`}),` line becomes an output signal. Outputs appear in the Variables drawer with an `,(0,n.jsx)(r.strong,{children:`ƒ`}),` badge and can be added to any panel, like any other signal.`]}),`
`,(0,n.jsx)(r.p,{children:`Calculations work on log files and on live data. They are saved with the workspace: the code, the inputs, the rate and the units. The results are not saved; they are calculated again when the workspace opens.`}),`
`,(0,n.jsxs)(r.p,{children:[`The language is a small part of Lua. You do not need to know Lua: `,(0,n.jsx)(r.a,{href:`/docs/workspace/calculation-reference`,children:`Calculation language and functions`}),` has everything a calculation can use.`]}),`
`,(0,n.jsx)(r.h2,{children:`The Calculations drawer`}),`
`,(0,n.jsx)(i,{name:`calculations-drawer`,alt:`The Calculations drawer with one calculation, Electrical power, marked with a green dot. Under it, its source [1] ev-drive and its three outputs Power in kW, Energy in kWh and Smooth in kW.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`New calculation`}),` (`,(0,n.jsx)(r.strong,{children:`+`}),`) makes a calculation and opens its panel.`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`Search calculations.`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`A calculation`}),` with its state dot, its source, and its outputs with their units. Click it to open its panel.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Calculations`}),` in the left rail opens the drawer.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`The state dot is green when the calculation runs, red when it has an error, and amber while it waits for a missing input or source. The rail's `,(0,n.jsx)(r.strong,{children:`ƒ`}),` chip shows the same colours.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Each calculation's `,(0,n.jsx)(r.strong,{children:`More`}),` menu has `,(0,n.jsx)(r.strong,{children:`Rename…`}),`, `,(0,n.jsx)(r.strong,{children:`Duplicate`}),` and `,(0,n.jsx)(r.strong,{children:`Delete`}),`; right-click a calculation in the Variables drawer for the same menu. Closing a calculation's panel does not delete it. Deleting a calculation closes its panels; the message offers `,(0,n.jsx)(r.strong,{children:`Undo`}),`.`]}),`
`,(0,n.jsx)(r.h2,{children:`Making a calculation`}),`
`,(0,n.jsxs)(r.p,{children:[`You can start a calculation in three ways: `,(0,n.jsx)(r.strong,{children:`New calculation`}),` in the drawer, `,(0,n.jsx)(r.strong,{children:`New calculation`}),` in the command palette, or a `,(0,n.jsx)(r.strong,{children:`Calculation`}),` panel from the panel gallery. Each one makes a new calculation and opens its panel.`]}),`
`,(0,n.jsx)(i,{name:`calculation`,alt:`The calculation panel Electrical power, docked. From is [1] ev-drive, Rate is PackVoltage at 50 Hz, the inputs are PackVoltage and PackCurrent. The code has a comment, a local value p and three outputs Power, Energy and Smooth. The Outputs table shows each output with its unit and a small preview plot.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Title:`}),` the calculation's name. Rename the panel (`,(0,n.jsx)(r.code,{children:`F2`}),`, or the tab's `,(0,n.jsx)(r.strong,{children:`Rename…`}),`) to rename the calculation.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`From:`}),` the source all inputs are read from.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Rate:`}),` what drives the calculation.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Inputs:`}),` one chip per input. `,(0,n.jsx)(r.strong,{children:`+`}),` (`,(0,n.jsx)(r.strong,{children:`Add input`}),`) opens a signal picker.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Code:`}),` one assignment per line.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Outputs:`}),` each output with its unit and a preview of the whole run.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Unit:`}),` click it to type the unit.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`Step by step`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Add inputs.`}),` Drag a signal from the Variables drawer onto the code. It becomes an input, and its name is typed where you dropped it. The first input also sets `,(0,n.jsx)(r.strong,{children:`From`}),` to its source.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Write the code.`}),` One assignment per line. `,(0,n.jsx)(r.code,{children:`Name = expression`}),` makes an output called `,(0,n.jsx)(r.code,{children:`Name`}),`. `,(0,n.jsx)(r.code,{children:`local x = expression`}),` makes a temporary value that is not an output. Completion offers the inputs and the functions as you type.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Save.`}),` Press `,(0,n.jsx)(r.code,{children:`Ctrl+S`}),`, or the `,(0,n.jsx)(r.strong,{children:`Save`}),` icon. The calculation runs and the outputs appear.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Set the units.`}),` Click an output's unit and type it (up to 16 characters). `,(0,n.jsx)(r.code,{children:`Enter`}),` keeps it, `,(0,n.jsx)(r.code,{children:`Esc`}),` cancels. The unit is filled in for you only when the output is one input multiplied or divided by a plain number; otherwise you type it.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Use the outputs.`}),` Find them in the Variables drawer and add them to an Oscilloscope, Values, XY or Map panel.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`Inputs`}),`
`,(0,n.jsx)(r.p,{children:`Click an input chip to edit it:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Name`}),` is the name used in the code. By default it is the signal's name. Characters other than letters, digits and `,(0,n.jsx)(r.code,{children:`_`}),` become `,(0,n.jsx)(r.code,{children:`_`}),`, and a name that starts with a digit gets a `,(0,n.jsx)(r.code,{children:`_`}),` in front. Renaming it changes every use in the code.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Signal`}),` is the signal it reads. When the name and the signal differ, the chip shows both.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Remove input`}),` removes it.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Inputs come from the `,(0,n.jsx)(r.strong,{children:`From`}),` source, except outputs of other calculations (see Chaining below). To run the same calculation on another file, pick that file in `,(0,n.jsx)(r.strong,{children:`From`}),`: the list shows each open source with how many of the inputs it has. Inputs are matched by signal name. An input that is not found turns red and offers `,(0,n.jsx)(r.strong,{children:`Replace`}),`; only the outputs that use it stop.`]}),`
`,(0,n.jsx)(r.h3,{children:`Rate`}),`
`,(0,n.jsxs)(r.p,{children:[`The calculation runs once per sample of the `,(0,n.jsx)(r.strong,{children:`Rate`}),` input, which is the first input you added unless you change it. The other inputs give their latest value at that moment. `,(0,n.jsx)(r.strong,{children:`Rate`}),` can also be a fixed rate: 1, 10, 100 or 1000 Hz.`]}),`
`,(0,n.jsx)(r.h2,{children:`Saving, errors and waiting`}),`
`,(0,n.jsx)(i,{name:`calculation-error`,alt:`The calculation panel with an unsaved change: a dot after the title and a Save icon among the tools. Line 6 of the code is highlighted in red, and the problems line at the bottom says Line 6, maximum is not a helper.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`•`}),` after the title: the code has changes that are not saved yet.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Save`}),` (`,(0,n.jsx)(r.code,{children:`Ctrl+S`}),`), shown only while there are unsaved changes.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The line with the error`}),` is highlighted.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The problems line`}),` says which line and what is wrong, in plain words.`]}),`
`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`The outputs always come from the last saved code. Unsaved changes stay in the panel but are not saved with the workspace. `,(0,n.jsx)(r.strong,{children:`Closing the panel discards them.`})]}),`
`,(0,n.jsx)(r.li,{children:`An error stops every output of the calculation. Fix the line and save again.`}),`
`,(0,n.jsxs)(r.li,{children:[`A calculation `,(0,n.jsx)(r.strong,{children:`waits`}),` (amber, `,(0,n.jsx)(r.strong,{children:`Waiting`}),`) when its source is closed, and shows how many inputs are missing when inputs are not found. `,(0,n.jsx)(r.strong,{children:`From`}),` never switches by itself, and calculations are never deleted by themselves.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Beside the title, the panel shows the state when there is one: `,(0,n.jsx)(r.strong,{children:`Error`}),`, `,(0,n.jsx)(r.strong,{children:`Calculating`}),` with the progress, the number of missing inputs, or `,(0,n.jsx)(r.strong,{children:`Waiting`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Long files and live sources`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Long files:`}),` the calculation runs in the background. The drawer shows its progress, and panels draw the outputs as they are calculated.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Live sources:`}),` the code runs on each new sample. The dot is green, as for live sources.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Using outputs elsewhere`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Outputs are listed in the Variables drawer under their calculation, with an `,(0,n.jsx)(r.strong,{children:`ƒ`}),` badge instead of a source number.`]}),`
`,(0,n.jsxs)(r.li,{children:[`In the Oscilloscope's signal column, an output carries the `,(0,n.jsx)(r.strong,{children:`ƒ`}),` badge. While its calculation has an error or waits, an alert replaces the ƒ, red or amber, with the reason in its tooltip.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Chaining:`}),` an output of one calculation can be an input of another. Drag it onto the other calculation's code. It runs after the calculation it reads. Calculations that read each other in a circle are an error, on each of them.`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};