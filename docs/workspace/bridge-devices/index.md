# Bridge devices

Adding a Bridge CAN or Bridge Serial device on the local network or through Plotune cloud, connecting it and starting a capture.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## Bridge devices in the workspace

 

A Bridge device is a source like a file, with its own number and colour. Its channels feed the Trace, the Oscilloscope, the Terminal, Diagnostics and Calibration while a capture runs. The inputs and outputs of a Bridge I/O are signals in the Variables drawer.

 

For the hardware itself (channels, connectors, specifications), see the module pages: [Bridge CAN](https://www.plotune.net/bridge/can), [Bridge Serial](https://www.plotune.net/bridge/serial), [Bridge DAQ](https://www.plotune.net/bridge/daq) and [Bridge I/O](https://www.plotune.net/bridge/io). This page covers what you do in the workspace.

 

## Adding a device

 

Open  Add source → Bridge device  in the left rail. It offers:

 

- CAN device…  for a Bridge CAN.
 
- Serial device…  for a Bridge Serial.
 
- I/O device…  for a Bridge I/O, on the local network.
 
- Cloud device…  for a device paired to your Plotune account.

 

### On the local network

 

Use this when the device and your computer are on the same network.

 

- Enter the  Device address , as `host:port` or `wss://host:port`, for example `192.168.1.50:9101`.
 
- Press  Connect .

 

The device must allow the page you connect from. The form shows the origin to allow on the device, with a copy button.

 

In Bridge Web, the browser asks for permission to access devices on your local network. Choose  Allow . If you blocked it, change it in the site settings of your browser ( Local network → Allow ). The traffic goes straight to your device, not through Plotune.

 

### Through Plotune cloud

 

Use  Cloud device…  when the device is somewhere else.

 

- Sign in with your Plotune account.
 
- Choose a  Project . Its devices are listed.
 
- Press  Connect  beside a device.

 

To pair a new device, use  Add a device with a pairing code . Enter the project ID and the code on the device.

 

## Device rows in Sources

 

Each device has a row in the Sources drawer. The dot beside it shows the state:

 

| Dot | State |
| --- | --- |
| Green | Connected and live |
| Grey | Busy, for example while connecting |
| Red | Lost; the workspace keeps retrying |
| Hollow | Offline |
| Amber | Needs your action |

 

Select the row for its quick actions, such as  Connect  or  Disconnect ,  Configure  and  More . A remembered device stays in the list after a reload; connect it again from its row.

 

## Configuring a device

 

Select the device and press `Enter`, or choose  Configure… .

 

| Device | Tabs |
| --- | --- |
| Bridge CAN | General, Channels, Decoders, Diagnostics, XCP, Info |
| Bridge Serial | General, Port, Decoder, Info |
| Bridge I/O | General, Channels, Info |

 

- General:  name, number, colour, time offset, the connection (local network or Plotune cloud), the  Allowed origin  to set on the device, and  When opened  ( Connect ,  Start capture ), which can connect the device and start the capture when the workspace opens.
 
- Channels  (CAN): the CAN channels and their settings.
 
- Decoders  (CAN): DBC files per channel. See [DBCs and decoders](https://www.plotune.net/docs/workspace/sources).
 
- Diagnostics  (CAN): the diagnostic link used by the [Diagnostics](https://www.plotune.net/docs/workspace/diagnostics) panel.
 
- XCP  (CAN): the A2L and the XCP settings used by the [Calibration](https://www.plotune.net/docs/workspace/calibration) panel.
 
- Port  (Serial): the serial port settings.
 
- Decoder  (Serial): the serial decoder that turns bytes into signals.
 
- Channels  (I/O): the live inputs with their settings, and the outputs.  Save on device  keeps the settings when the device restarts.

 

## Switching the outputs of a Bridge I/O

 

The outputs are off until you arm them.

 

- Open the device's configuration window and choose  Channels .
 
- Press  Arm .
 
- Switch a digital output, or enter the value of an analog output and press `Enter`.
 
- Press  Disarm  to switch every output off.

 

Closing the window does not disarm the outputs. The device's row in Sources shows  Armed  as long as they are. The device switches all outputs off by itself when the page or the connection stops, or when it finds a fault on an output. The reason then stands above the outputs. The workspace never arms the outputs again by itself.

 

The range of an analog output can only be changed while the outputs are disarmed.

 

## Capturing

 

- Start capture  in the top bar starts the capture on the connected devices. The command palette also has  Start capture on all devices  and  Stop capture on all devices .
 
- To record what the devices send, use  Record . See [Recording, export and saving](https://www.plotune.net/docs/workspace/recording-and-saving).
 
- To send frames, use the [Generator](https://www.plotune.net/docs/workspace/generator). For serial commands, use the [Terminal](https://www.plotune.net/docs/workspace/terminal) or the Generator.

 

The workspace can also use CAN interfaces and serial ports of the computer itself, Nexus Edge devices and network sources. They work like Bridge devices in the workspace. See [Interfaces and network sources](https://www.plotune.net/docs/workspace/live-sources).

Source: https://www.plotune.net/docs/workspace/bridge-devices
