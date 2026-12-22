# Interfaces and network sources

CAN interfaces and serial ports of the computer, Nexus Edge devices, MQTT, WebSocket, TCP, UDP and DDS, and how their messages become signals.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Getting started

## Live sources besides Bridge devices

 

Besides files and [Bridge devices](https://www.plotune.net/docs/workspace/bridge-devices), the workspace reads live data from interfaces of your computer, from Nexus Edge devices of your Plotune projects and from the network. Each one is a source with its own number, colour, time offset and configuration window, like any other. See [Sources, files and decoders](https://www.plotune.net/docs/workspace/sources).

 

All of them are in the add-source menu of the left rail:

 

The Add source menu of the left rail: CAN interface, Serial port, Bridge device, Nexus Edge, Network, Extension, then Open file, Open calibration image and Open log set.

 

| Entry | What it adds | Where |
| --- | --- | --- |
| CAN interface… | A CAN interface of the computer | Both; SocketCAN and Vector only in the desktop application |
| Serial port… | A serial port of the computer | Both |
| Bridge device | A Bridge CAN, Bridge Serial, Bridge I/O or cloud device | Both |
| Nexus Edge… | A CAN device of a Nexus Edge, read only | Both |
| Network → MQTT… | Messages of an MQTT broker | Both |
| Network → WebSocket… | Messages of a WebSocket server | Both |
| Network → TCP…, UDP… | Bytes from a TCP connection or UDP datagrams | Desktop application |
| Network → DDS… | Topics of a DDS domain | Desktop application |
| Extension… | A program that offers signals | Both. See Extensions and extension panels. |

 

A new source opens its configuration window. Nothing is added to a panel by itself: put its signals into panels from the Variables drawer.  Start capture  in the top bar starts every connected source together, and  Stop capture  stops them.

 

## CAN interfaces and serial ports of the computer

 

CAN interface…  lists the CAN interfaces the computer has and follows them as they are plugged in and out:

 

- SocketCAN  interfaces such as `can0`, classic CAN and CAN FD. The bit rate is the one set in the system. Desktop application on Linux.
 
- Vector VN16xx  USB interfaces. The VN1610 is supported; a VN1640A opens as experimental. On Linux, the installed packages give your user access to the device. Desktop application on Linux.
 
- SLCAN  adapters: USB serial CAN adapters that speak the SLCAN protocol.

 

Serial port…  lists the serial ports of the computer. Its  Port  tab sets the baud rate, data bits, parity and stop bits, and the [Terminal](https://www.plotune.net/docs/workspace/terminal) shows the modem lines.

 

In Bridge Web, both entries open the browser's own port chooser. Pick the port and allow it. Bridge Web finds the same adapter again by its USB identity the next time the workspace opens.

 

On Linux, when the desktop application has no permission to open the device, it shows the command that gives your user access, with  Copy command . Run it in a terminal and start the application again.

 

A CAN interface has the same tabs as a Bridge CAN device, so the Trace, the Oscilloscope, the Generator, Diagnostics and Calibration work with it in the same way.

 

## Nexus Edge devices

 

Nexus Edge…  reads a CAN device that is attached to a Nexus Edge of one of your Plotune projects.

 

- Sign in with your Plotune account.
 
- Choose a  Project . Its Edges and their CAN devices are listed, each with its state, such as  Online ,  Offline  or  In use .
 
- Press  Connect  beside a device.

 

A Nexus Edge device is read only: it feeds the Trace, the Oscilloscope and the other panels that show data, but it cannot send. Its configuration window has  General ,  Channels ,  Decoders  and  Info .

 

## MQTT

 

- Choose  Network → MQTT… .
 
- On  General , enter the broker's  Address , for example `wss://broker.example.com:8884/mqtt`. Add  User ,  Password  and  Client ID  when the broker needs them. Press  Connect .
 
- On  Topics , add the topics to subscribe to with  Add topic , each with its  QoS  (0 or 1). Wildcards such as `plant/+/temp` work.  Paste list  adds many topics at once, one per line.

 

Bridge Web connects to brokers over WebSocket (`ws://` or `wss://`). The desktop application also connects over TCP: `mqtt://host:1883` or `mqtts://host:8883`.

 

The password is kept in the system keyring by the desktop application, and only in memory by Bridge Web. It is never shown again.

 

## WebSocket

 

- Choose  Network → WebSocket… .
 
- On  General , enter the server's  Address  (`ws://` or `wss://`) and press  Connect .
 
- When the server needs a request first, for example a subscription, type it in  Send on connect . It is sent after every connect.

 

When the connection is lost, the WebSocket and MQTT sources try again after 1, 2, 4, 8, 15 and 30 seconds, then every 30 seconds.

 

## How messages become signals

 

MQTT, WebSocket and the JSON decoder of TCP and UDP sources read each message as JSON:

 

- Every number in the message is a signal, named by its path, for example `motor.speed` or `cells[3].voltage`. A `true` or `false` is 1 or 0.
 
- A message that is a bare number is one signal.
 
- Text values and `null` are not signals.
 
- With MQTT, the signals of each topic are grouped under the topic.

 

By default a sample's time is the time the message arrived. Set  Time  to  From message  to take it from the message: give the  Path  of the time value, such as `time` or `meta.ts`, and its  Unit : `s`, `ms`, `µs`, `ns` or  ISO  for a date and time text. A message whose time cannot be read is left out.

 

A message is left out when it is not JSON, is larger than 64 KiB, nests deeper than 8 levels or holds more than 256 values. A source takes up to 2000 signals. The  Info  tab counts the messages, the signals and what was left out, with the reason.

 

## TCP and UDP

 

TCP and UDP sources bring bytes, like a serial port. Desktop application on Linux.

 

- TCP… : the  Address  (host) and  Port  of the server, and  TLS  for an encrypted connection.
 
- UDP… : the  Port  to listen on. To join a multicast group, enter the  Group  and, if needed, the network  Interface .

 

Their  Decoder  tab turns the bytes into signals with a serial decoder, for example JSON lines. See [Serial decoders](https://www.plotune.net/docs/workspace/serial-decoders). The [Terminal](https://www.plotune.net/docs/workspace/terminal) shows their traffic.

 

## DDS

 

DDS…  joins a DDS domain as a reader. Desktop application on Linux.

 

- On  General , set the  Domain  number.  Interface  is  Automatic  unless the computer has several networks. Add  Peers  when discovery has to reach other hosts directly. Press  Connect .
 
- On  Topics , the topics the domain advertises are listed with their  Type  and the number of  Writers . Tick  Subscribe  for the topics you want.  Filter topics  narrows the list. ROS 2 topics and types have their ROS 2 names.
 
- A topic marked  No type  comes from a writer that does not send its type, such as ROS 2 Humble. On  Decoders , add the `.msg` or `.idl` files that describe it, together with the files those use. Then tick the topic.

 

The fields of each subscribed topic become signals under the topic.  Time  is the arrival time, or the time the writer stamped on the sample ( Source ). DDS only reads: it never writes to the domain.

Source: https://www.plotune.net/docs/workspace/live-sources
