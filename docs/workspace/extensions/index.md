# Extensions and extension panels

Connecting an extension, its settings, and the panels it shows: lock and trust, signal zones, links and warnings.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## What an extension is

 

An extension is a separate program that works with the workspace. It can:

 

- offer  live signals , which you use like the signals of any other source;
 
- have  settings  of its own, shown in its configuration window;
 
- open  file formats  of its own: its file types then appear in the file dialog of  Open file… ;
 
- take signals from the workspace, through a [Route](https://www.plotune.net/docs/workspace/route) or a signal zone of its panel;
 
- show  panels  of its own: inputs, values, buttons and drop zones that the workspace draws for it.

 

Extensions are written with the Plotune SDK. Find ready ones on the [extensions page](https://www.plotune.net/extensions).

 

An extension is a source with its own number and colour. Its signals are in the Variables drawer, and the Sources drawer shows its state.

 

## Adding an extension

 

Add source → Extension…  adds one.

 

In Bridge Web , start the extension yourself. When it starts, it prints its connection address, for example `ws://127.0.0.1:43120/plotune/v2#token=…`. Paste the whole address into  Address  on the  General  tab and press  Connect . The part after `#token=` is a secret: Bridge Web keeps it in this browser, never in the workspace or an export. When the browser no longer has it, the tab says  Paste the address again .

 

In the desktop application ,  Extension…  asks how:

 

- Folder…  picks the extension's folder. The application starts the program itself and stops it when you press  Stop  or close the application. If the program ends by itself, it is started again after 1, 5 and 30 seconds, then not again until you press  Start .
 
- Address…  connects to an extension you started yourself, as in Bridge Web. The secret part of the address is kept in the system keyring.

 

Starting an extension runs a program with your rights. The application starts only extensions you added.

 

An address with `ws://` must point to your own computer (`127.0.0.1` or `localhost`). An extension on another computer needs a `wss://` address.

 

When opened: Connect  ( Start  for a folder) connects the extension when the workspace opens.

 

## Settings and information

 

- Settings  shows the extension's own form. Every change is sent at once. A value the extension refuses shows the reason under the field. A password is only sent, never shown back.
 
- Info  shows the address, the extension's name and version, its state, the time since it connected, reconnects, the frames and samples it sent and what was dropped. Started from a folder, it also shows the program's CPU and memory use.
 
- Stop  (or  Disconnect ) ends the connection. The workspace does not connect again until you ask.
 
- Revoke…  forgets the extension's secret and the trust in its panels. The address must be pasted again, and the panels ask for trust again.

 

## Extension panels

 

When a connected extension offers panels, you add them like any other panel:

 

- In the panel gallery, under the extension's name.
 
- In the command palette:  Add panel:  extension  ›  panel  .
 
- Right-click the canvas:  Extensions  lists each extension with its panels.

 

An extension panel named Motor tuning from the extension Lab bench, docked and unlocked. The Tuning page shows the Gains section with Kp, a Target speed slider, an Enable switch, a Mode choice and a Note, and the State section with the Speed value, a State indicator showing Run, a Load meter, a Time in mode pie, a Clear fault button, a link and a Max temperature zone.

 

- Source chip  of the extension, with its state dot.
 
- Locked  or  Writes on , and the lock button.
 
- More:   Rename… ,  Float ,  Show another extension panel ,  Signal zones…  and  Close .
 
- Pages  of the panel, as tabs. A narrow panel shows a  Page  list instead.
 
- Inputs:  numbers, sliders, switches, choices and text fields.
 
- Values:  signal values, indicators, meters and pie charts.
 
- A signal zone:  drop a signal on it to send that signal to the extension.

 

The workspace draws every part of the panel. It works docked, floating and in a narrow window: below a certain width it becomes one column.

 

### Locked until you unlock it

 

Every extension panel opens  Locked . While it is locked, inputs, buttons and zones do nothing; values still update and links still open. Press the lock to unlock it, and the chip says  Writes on .

 

The first unlock of any panel of an extension asks whether you trust it:  Unlock  or  Keep locked . The answer is remembered for that extension. A changed extension folder, a new secret or  Revoke  asks again.

 

Some buttons and switches ask once more before they act, because the extension marked them so.

 

### Signal zones

 

A zone takes signals from the workspace. Drag a signal from the Variables drawer onto it. The zone says when a signal is of the wrong kind. The first route of each zone asks you first. The route also appears, read-only, in [Route](https://www.plotune.net/docs/workspace/route) panels.

 

### Links

 

A link opens a web page in your system browser. Only `https` addresses open, and the first time for each address the workspace asks:  Open in browser  or  Cancel .

 

### Warnings

 

An extension can show a warning dialog,  Warning  or  Critical , with up to three actions and  Dismiss . Warnings are off until you turn them on with the  Warnings  switch in the  Panels  section of the extension's  Info  tab. While they are off, they are counted there. The actions of a warning need the extension's trust.

 

### When the extension is not connected

 

A panel whose extension is not connected says so, with  Connect  and  Open Sources . Its place in the layout and the signals in its zones are kept in the workspace, so the panel comes back when the extension connects again.

Source: https://www.plotune.net/docs/workspace/extensions
