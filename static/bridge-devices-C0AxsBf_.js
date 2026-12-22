import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`Bridge devices in the workspace`}),`
`,(0,n.jsx)(r.p,{children:`A Bridge device is a source like a file, with its own number and colour. Its channels feed the Trace, the Oscilloscope, the Terminal, Diagnostics and Calibration while a capture runs. The inputs and outputs of a Bridge I/O are signals in the Variables drawer.`}),`
`,(0,n.jsxs)(r.p,{children:[`For the hardware itself (channels, connectors, specifications), see the module pages: `,(0,n.jsx)(r.a,{href:`/bridge/can`,children:`Bridge CAN`}),`, `,(0,n.jsx)(r.a,{href:`/bridge/serial`,children:`Bridge Serial`}),`, `,(0,n.jsx)(r.a,{href:`/bridge/daq`,children:`Bridge DAQ`}),` and `,(0,n.jsx)(r.a,{href:`/bridge/io`,children:`Bridge I/O`}),`. This page covers what you do in the workspace.`]}),`
`,(0,n.jsx)(r.h2,{children:`Adding a device`}),`
`,(0,n.jsxs)(r.p,{children:[`Open `,(0,n.jsx)(r.strong,{children:`Add source → Bridge device`}),` in the left rail. It offers:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`CAN device…`}),` for a Bridge CAN.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Serial device…`}),` for a Bridge Serial.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`I/O device…`}),` for a Bridge I/O, on the local network.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Cloud device…`}),` for a device paired to your Plotune account.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{children:`On the local network`}),`
`,(0,n.jsx)(r.p,{children:`Use this when the device and your computer are on the same network.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Enter the `,(0,n.jsx)(r.strong,{children:`Device address`}),`, as `,(0,n.jsx)(r.code,{children:`host:port`}),` or `,(0,n.jsx)(r.code,{children:`wss://host:port`}),`, for example `,(0,n.jsx)(r.code,{children:`192.168.1.50:9101`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Connect`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The device must allow the page you connect from. The form shows the origin to allow on the device, with a copy button.`}),`
`,(0,n.jsxs)(r.p,{children:[`In Bridge Web, the browser asks for permission to access devices on your local network. Choose `,(0,n.jsx)(r.strong,{children:`Allow`}),`. If you blocked it, change it in the site settings of your browser (`,(0,n.jsx)(r.strong,{children:`Local network → Allow`}),`). The traffic goes straight to your device, not through Plotune.`]}),`
`,(0,n.jsx)(r.h3,{children:`Through Plotune cloud`}),`
`,(0,n.jsxs)(r.p,{children:[`Use `,(0,n.jsx)(r.strong,{children:`Cloud device…`}),` when the device is somewhere else.`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Sign in with your Plotune account.`}),`
`,(0,n.jsxs)(r.li,{children:[`Choose a `,(0,n.jsx)(r.strong,{children:`Project`}),`. Its devices are listed.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Connect`}),` beside a device.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`To pair a new device, use `,(0,n.jsx)(r.strong,{children:`Add a device with a pairing code`}),`. Enter the project ID and the code on the device.`]}),`
`,(0,n.jsx)(r.h2,{children:`Device rows in Sources`}),`
`,(0,n.jsx)(r.p,{children:`Each device has a row in the Sources drawer. The dot beside it shows the state:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Dot`}),(0,n.jsx)(r.th,{children:`State`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Green`}),(0,n.jsx)(r.td,{children:`Connected and live`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Grey`}),(0,n.jsx)(r.td,{children:`Busy, for example while connecting`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Red`}),(0,n.jsx)(r.td,{children:`Lost; the workspace keeps retrying`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Hollow`}),(0,n.jsx)(r.td,{children:`Offline`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Amber`}),(0,n.jsx)(r.td,{children:`Needs your action`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Select the row for its quick actions, such as `,(0,n.jsx)(r.strong,{children:`Connect`}),` or `,(0,n.jsx)(r.strong,{children:`Disconnect`}),`, `,(0,n.jsx)(r.strong,{children:`Configure`}),` and `,(0,n.jsx)(r.strong,{children:`More`}),`. A remembered device stays in the list after a reload; connect it again from its row.`]}),`
`,(0,n.jsx)(r.h2,{children:`Configuring a device`}),`
`,(0,n.jsxs)(r.p,{children:[`Select the device and press `,(0,n.jsx)(r.code,{children:`Enter`}),`, or choose `,(0,n.jsx)(r.strong,{children:`Configure…`}),`.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Device`}),(0,n.jsx)(r.th,{children:`Tabs`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge CAN`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`General`}),`, `,(0,n.jsx)(r.strong,{children:`Channels`}),`, `,(0,n.jsx)(r.strong,{children:`Decoders`}),`, `,(0,n.jsx)(r.strong,{children:`Diagnostics`}),`, `,(0,n.jsx)(r.strong,{children:`XCP`}),`, `,(0,n.jsx)(r.strong,{children:`Info`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge Serial`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`General`}),`, `,(0,n.jsx)(r.strong,{children:`Port`}),`, `,(0,n.jsx)(r.strong,{children:`Decoder`}),`, `,(0,n.jsx)(r.strong,{children:`Info`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Bridge I/O`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.strong,{children:`General`}),`, `,(0,n.jsx)(r.strong,{children:`Channels`}),`, `,(0,n.jsx)(r.strong,{children:`Info`})]})]})]})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`General:`}),` name, number, colour, time offset, the connection (local network or Plotune cloud), the `,(0,n.jsx)(r.strong,{children:`Allowed origin`}),` to set on the device, and `,(0,n.jsx)(r.strong,{children:`When opened`}),` (`,(0,n.jsx)(r.strong,{children:`Connect`}),`, `,(0,n.jsx)(r.strong,{children:`Start capture`}),`), which can connect the device and start the capture when the workspace opens.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Channels`}),` (CAN): the CAN channels and their settings.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Decoders`}),` (CAN): DBC files per channel. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/sources`,children:`DBCs and decoders`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Diagnostics`}),` (CAN): the diagnostic link used by the `,(0,n.jsx)(r.a,{href:`/docs/workspace/diagnostics`,children:`Diagnostics`}),` panel.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`XCP`}),` (CAN): the A2L and the XCP settings used by the `,(0,n.jsx)(r.a,{href:`/docs/workspace/calibration`,children:`Calibration`}),` panel.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Port`}),` (Serial): the serial port settings.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Decoder`}),` (Serial): the serial decoder that turns bytes into signals.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Channels`}),` (I/O): the live inputs with their settings, and the outputs. `,(0,n.jsx)(r.strong,{children:`Save on device`}),` keeps the settings when the device restarts.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{children:`Switching the outputs of a Bridge I/O`}),`
`,(0,n.jsx)(r.p,{children:`The outputs are off until you arm them.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Open the device's configuration window and choose `,(0,n.jsx)(r.strong,{children:`Channels`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Arm`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Switch a digital output, or enter the value of an analog output and press `,(0,n.jsx)(r.code,{children:`Enter`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Press `,(0,n.jsx)(r.strong,{children:`Disarm`}),` to switch every output off.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Closing the window does not disarm the outputs. The device's row in Sources shows `,(0,n.jsx)(r.strong,{children:`Armed`}),` as long as they are. The device switches all outputs off by itself when the page or the connection stops, or when it finds a fault on an output. The reason then stands above the outputs. The workspace never arms the outputs again by itself.`]}),`
`,(0,n.jsx)(r.p,{children:`The range of an analog output can only be changed while the outputs are disarmed.`}),`
`,(0,n.jsx)(r.h2,{children:`Capturing`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Start capture`}),` in the top bar starts the capture on the connected devices. The command palette also has `,(0,n.jsx)(r.strong,{children:`Start capture on all devices`}),` and `,(0,n.jsx)(r.strong,{children:`Stop capture on all devices`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`To record what the devices send, use `,(0,n.jsx)(r.strong,{children:`Record`}),`. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/recording-and-saving`,children:`Recording, export and saving`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`To send frames, use the `,(0,n.jsx)(r.a,{href:`/docs/workspace/generator`,children:`Generator`}),`. For serial commands, use the `,(0,n.jsx)(r.a,{href:`/docs/workspace/terminal`,children:`Terminal`}),` or the Generator.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`The workspace can also use CAN interfaces and serial ports of the computer itself, Nexus Edge devices and network sources. They work like Bridge devices in the workspace. See `,(0,n.jsx)(r.a,{href:`/docs/workspace/live-sources`,children:`Interfaces and network sources`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};