import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Shot:i}=r;return i||a(`Shot`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What an extension is`}),`
`,(0,n.jsx)(r.p,{children:`An extension is a separate program that works with the workspace. It can:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`offer `,(0,n.jsx)(r.strong,{children:`live signals`}),`, which you use like the signals of any other source;`]}),`
`,(0,n.jsxs)(r.li,{children:[`have `,(0,n.jsx)(r.strong,{children:`settings`}),` of its own, shown in its configuration window;`]}),`
`,(0,n.jsxs)(r.li,{children:[`open `,(0,n.jsx)(r.strong,{children:`file formats`}),` of its own: its file types then appear in the file dialog of `,(0,n.jsx)(r.strong,{children:`Open file…`}),`;`]}),`
`,(0,n.jsxs)(r.li,{children:[`take signals from the workspace, through a `,(0,n.jsx)(r.a,{href:`/docs/workspace/route`,children:`Route`}),` or a signal zone of its panel;`]}),`
`,(0,n.jsxs)(r.li,{children:[`show `,(0,n.jsx)(r.strong,{children:`panels`}),` of its own: inputs, values, buttons and drop zones that the workspace draws for it.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Extensions are written with the Plotune SDK. Find ready ones on the `,(0,n.jsx)(r.a,{href:`/extensions`,children:`extensions page`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`An extension is a source with its own number and colour. Its signals are in the Variables drawer, and the Sources drawer shows its state.`}),`
`,(0,n.jsx)(r.h2,{children:`Adding an extension`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Add source → Extension…`}),` adds one.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`In Bridge Web`}),`, start the extension yourself. When it starts, it prints its connection address, for example `,(0,n.jsx)(r.code,{children:`ws://127.0.0.1:43120/plotune/v2#token=…`}),`. Paste the whole address into `,(0,n.jsx)(r.strong,{children:`Address`}),` on the `,(0,n.jsx)(r.strong,{children:`General`}),` tab and press `,(0,n.jsx)(r.strong,{children:`Connect`}),`. The part after `,(0,n.jsx)(r.code,{children:`#token=`}),` is a secret: Bridge Web keeps it in this browser, never in the workspace or an export. When the browser no longer has it, the tab says `,(0,n.jsx)(r.strong,{children:`Paste the address again`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`In the desktop application`}),`, `,(0,n.jsx)(r.strong,{children:`Extension…`}),` asks how:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Folder…`}),` picks the extension's folder. The application starts the program itself and stops it when you press `,(0,n.jsx)(r.strong,{children:`Stop`}),` or close the application. If the program ends by itself, it is started again after 1, 5 and 30 seconds, then not again until you press `,(0,n.jsx)(r.strong,{children:`Start`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Address…`}),` connects to an extension you started yourself, as in Bridge Web. The secret part of the address is kept in the system keyring.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Starting an extension runs a program with your rights. The application starts only extensions you added.`}),`
`,(0,n.jsxs)(r.p,{children:[`An address with `,(0,n.jsx)(r.code,{children:`ws://`}),` must point to your own computer (`,(0,n.jsx)(r.code,{children:`127.0.0.1`}),` or `,(0,n.jsx)(r.code,{children:`localhost`}),`). An extension on another computer needs a `,(0,n.jsx)(r.code,{children:`wss://`}),` address.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`When opened: Connect`}),` (`,(0,n.jsx)(r.strong,{children:`Start`}),` for a folder) connects the extension when the workspace opens.`]}),`
`,(0,n.jsx)(r.h2,{children:`Settings and information`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Settings`}),` shows the extension's own form. Every change is sent at once. A value the extension refuses shows the reason under the field. A password is only sent, never shown back.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Info`}),` shows the address, the extension's name and version, its state, the time since it connected, reconnects, the frames and samples it sent and what was dropped. Started from a folder, it also shows the program's CPU and memory use.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Stop`}),` (or `,(0,n.jsx)(r.strong,{children:`Disconnect`}),`) ends the connection. The workspace does not connect again until you ask.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Revoke…`}),` forgets the extension's secret and the trust in its panels. The address must be pasted again, and the panels ask for trust again.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Extension panels`}),`
`,(0,n.jsx)(r.p,{children:`When a connected extension offers panels, you add them like any other panel:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`In the panel gallery, under the extension's name.`}),`
`,(0,n.jsxs)(r.li,{children:[`In the command palette: `,(0,n.jsxs)(r.strong,{children:[`Add panel: `,(0,n.jsx)(r.em,{children:`extension`}),` › `,(0,n.jsx)(r.em,{children:`panel`})]}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Right-click the canvas: `,(0,n.jsx)(r.strong,{children:`Extensions`}),` lists each extension with its panels.`]}),`
`]}),`
`,(0,n.jsx)(i,{name:`extension-panel`,alt:`An extension panel named Motor tuning from the extension Lab bench, docked and unlocked. The Tuning page shows the Gains section with Kp, a Target speed slider, an Enable switch, a Mode choice and a Note, and the State section with the Speed value, a State indicator showing Run, a Load meter, a Time in mode pie, a Clear fault button, a link and a Max temperature zone.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Source chip`}),` of the extension, with its state dot.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Locked`}),` or `,(0,n.jsx)(r.strong,{children:`Writes on`}),`, and the lock button.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`More:`}),` `,(0,n.jsx)(r.strong,{children:`Rename…`}),`, `,(0,n.jsx)(r.strong,{children:`Float`}),`, `,(0,n.jsx)(r.strong,{children:`Show another extension panel`}),`, `,(0,n.jsx)(r.strong,{children:`Signal zones…`}),` and `,(0,n.jsx)(r.strong,{children:`Close`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Pages`}),` of the panel, as tabs. A narrow panel shows a `,(0,n.jsx)(r.strong,{children:`Page`}),` list instead.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Inputs:`}),` numbers, sliders, switches, choices and text fields.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Values:`}),` signal values, indicators, meters and pie charts.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`A signal zone:`}),` drop a signal on it to send that signal to the extension.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The workspace draws every part of the panel. It works docked, floating and in a narrow window: below a certain width it becomes one column.`}),`
`,(0,n.jsx)(r.h3,{children:`Locked until you unlock it`}),`
`,(0,n.jsxs)(r.p,{children:[`Every extension panel opens `,(0,n.jsx)(r.strong,{children:`Locked`}),`. While it is locked, inputs, buttons and zones do nothing; values still update and links still open. Press the lock to unlock it, and the chip says `,(0,n.jsx)(r.strong,{children:`Writes on`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`The first unlock of any panel of an extension asks whether you trust it: `,(0,n.jsx)(r.strong,{children:`Unlock`}),` or `,(0,n.jsx)(r.strong,{children:`Keep locked`}),`. The answer is remembered for that extension. A changed extension folder, a new secret or `,(0,n.jsx)(r.strong,{children:`Revoke`}),` asks again.`]}),`
`,(0,n.jsx)(r.p,{children:`Some buttons and switches ask once more before they act, because the extension marked them so.`}),`
`,(0,n.jsx)(r.h3,{children:`Signal zones`}),`
`,(0,n.jsxs)(r.p,{children:[`A zone takes signals from the workspace. Drag a signal from the Variables drawer onto it. The zone says when a signal is of the wrong kind. The first route of each zone asks you first. The route also appears, read-only, in `,(0,n.jsx)(r.a,{href:`/docs/workspace/route`,children:`Route`}),` panels.`]}),`
`,(0,n.jsx)(r.h3,{children:`Links`}),`
`,(0,n.jsxs)(r.p,{children:[`A link opens a web page in your system browser. Only `,(0,n.jsx)(r.code,{children:`https`}),` addresses open, and the first time for each address the workspace asks: `,(0,n.jsx)(r.strong,{children:`Open in browser`}),` or `,(0,n.jsx)(r.strong,{children:`Cancel`}),`.`]}),`
`,(0,n.jsx)(r.h3,{children:`Warnings`}),`
`,(0,n.jsxs)(r.p,{children:[`An extension can show a warning dialog, `,(0,n.jsx)(r.strong,{children:`Warning`}),` or `,(0,n.jsx)(r.strong,{children:`Critical`}),`, with up to three actions and `,(0,n.jsx)(r.strong,{children:`Dismiss`}),`. Warnings are off until you turn them on with the `,(0,n.jsx)(r.strong,{children:`Warnings`}),` switch in the `,(0,n.jsx)(r.strong,{children:`Panels`}),` section of the extension's `,(0,n.jsx)(r.strong,{children:`Info`}),` tab. While they are off, they are counted there. The actions of a warning need the extension's trust.`]}),`
`,(0,n.jsx)(r.h3,{children:`When the extension is not connected`}),`
`,(0,n.jsxs)(r.p,{children:[`A panel whose extension is not connected says so, with `,(0,n.jsx)(r.strong,{children:`Connect`}),` and `,(0,n.jsx)(r.strong,{children:`Open Sources`}),`. Its place in the layout and the signals in its zones are kept in the workspace, so the panel comes back when the extension connects again.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};