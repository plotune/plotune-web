import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it is for`}),`
`,(0,n.jsx)(r.p,{children:`Route sends live signals from the workspace to an extension: for example, the measured speed to an extension that controls a test bench, or an event to an extension that logs it. It works in two modes:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Live:`}),` sends the chosen signals continuously, at a rate you choose.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Events:`}),` watches trigger signals and sends an event each time a trigger becomes true.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Route needs a connected extension that accepts signals. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/extensions`,children:`Extensions and extension panels`}),`. Nothing is sent until you press `,(0,n.jsx)(r.strong,{children:`Start`}),`, and nothing that Route sends is kept in the workspace.`]}),`
`,(0,n.jsx)(i,{name:`route`,alt:`A Route panel in Live mode with the target extension Lab bench chosen, the rate set to 10 Hz, and three live signals grouped under their source with their latest values.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Target:`}),` the extension to send to.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Mode:`}),` `,(0,n.jsx)(r.strong,{children:`Live`}),` or `,(0,n.jsx)(r.strong,{children:`Events`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Start`}),`, and `,(0,n.jsx)(r.strong,{children:`Stop`}),` while it runs. While it runs, the panel shows the time since the start, and in Events mode how many events were sent.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Rate`}),` (Live mode).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The signals`}),`, grouped by source and message, with their latest values.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Adding signals`}),`
`,(0,n.jsxs)(r.p,{children:[`Drag live signals from the Variables drawer onto the panel, or select them and use `,(0,n.jsx)(r.strong,{children:`Add to…`}),` with the Route's name. Only live signals can be routed: signals of a log file say `,(0,n.jsx)(r.strong,{children:`Live signals only`}),`. Right-click a signal for `,(0,n.jsx)(r.strong,{children:`Pace by`}),` and `,(0,n.jsx)(r.strong,{children:`Remove`}),`, or a source or message for `,(0,n.jsx)(r.strong,{children:`Remove`}),`. `,(0,n.jsx)(r.strong,{children:`More → Remove all signals`}),` empties the list.`]}),`
`,(0,n.jsx)(r.p,{children:`While Route runs, its target, mode, rate and signals are locked.`}),`
`,(0,n.jsx)(r.h2,{children:`Live mode`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Rate`}),` sets how often the signals are sent:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`All samples`}),` sends every sample as it arrives.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`1 kHz`}),`, `,(0,n.jsx)(r.strong,{children:`100 Hz`}),`, `,(0,n.jsx)(r.strong,{children:`10 Hz`}),` or `,(0,n.jsx)(r.strong,{children:`1 Hz`}),` sends the latest value of each signal at that rate.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Pace by`}),` a signal (in the signal's right-click menu) sends whenever that signal has a new sample.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Events mode`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Choose `,(0,n.jsx)(r.strong,{children:`Events`}),`. When the target accepts only events, Route switches to Events by itself.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Add event`}),` (`,(0,n.jsx)(r.strong,{children:`+`}),`). Name the event, and drop a trigger signal on it, or pick one from its list.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Start`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`An event is sent each time its trigger changes from 0 to any other value. A trigger that stays silent for a while counts as 0, so its next value is a new event. Right-click an event for `,(0,n.jsx)(r.strong,{children:`Rename`}),` and `,(0,n.jsx)(r.strong,{children:`Remove`}),`. A Route holds up to 64 events.`]}),`
`,(0,n.jsx)(r.h2,{children:`Signal zones of extension panels`}),`
`,(0,n.jsxs)(r.p,{children:[`When you drop a signal on a zone of an extension panel, that route is listed in Route panels too, read-only. Change it on the zone itself. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/extensions`,children:`Extensions and extension panels`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};