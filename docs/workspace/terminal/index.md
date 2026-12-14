# Terminal

Serial traffic as text or hex, with a command line to send.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Components

## What it is for

 

The Terminal shows serial traffic and sends commands. One Terminal can show the ports of every serial source together: Bridge Serial devices, the serial ports of the computer, and in the Plotune Desktop Application TCP and UDP sources.  Text  and  Hex  are two views of the same bytes.

 

A new Terminal shows no port. Turn on the ports you want with the port chips of the filter row.

 

## Toolbar

 

| Button | What it does |
| --- | --- |
| Text / Hex | The view (Ctrl+1 / Ctrl+2, or Alt+1 / Alt+2) |
| Filter | Opens the filter row |
| Follow | Keeps the newest line in view |
| Pause | Freezes the view (Space); the data keeps arriving |
| Port settings | Opens the configuration window of the port's source |
| More | Time format, text options, copy, export and clear |

 

More  has:

 

- Time:   Timestamps ,  Seconds since start  or  Wall clock .
 
- Text:   Show line endings  and  Show empty lines .
 
- Copy selection ,  Export text  (a `.txt` file) and  Clear view .

 

## Filter

 

The filter row has:

 

- one chip per port: click to show or hide it, right-click for  Only this  and  All ;
 
- Rx  and  Tx  chips;
 
- a  Decoded  chip for frames matched by the port's decoder;
 
- a search field for text or hex bytes. `Esc` clears it, and a second `Esc` closes the filter.

 

## Text and Hex

 

- Text  splits lines at LF, CR or CRLF. A run of four or more bytes that are not text is one mark, such as `36 B binary`. Click it to see those bytes in the Hex view.
 
- Hex  shows the bytes with their ASCII beside them.
 
- Sent and received bytes are never mixed in one row. Lost bytes appear as a  Lost  row.
 
- With a serial decoder on the port, a frame the decoder matched is one mark with the decoder's fields. The decoded fields are also signals in the Variables drawer, so you can plot them.

 

## Sending

 

The send bar at the bottom has:

 

- the  port picker ;
 
- the  Command  field;
 
- Text  or  Hex ;
 
- the  line ending  added to each command;
 
- Saved commands ;
 
- Send .

 

Type a command and press `Enter`. `↑` and `↓` go through the history of the port (up to 50 commands, saved with the workspace). `Esc` clears the field. If the port cannot send, the command stays in the field with the reason, for example  Refused · not connected .

 

Saved commands  are kept as items of a Generator list. They can also be sent periodically from the [Generator](https://www.plotune.net/docs/workspace/generator).

 

For a port that has modem lines (serial ports of the computer), the send bar shows them:  DTR  and  RTS  can be switched, and  CTS ,  DSR ,  DCD  and  RI  light up when they are on. Bridge Serial has no modem lines.

 

## Keys

 

Click the list first.

 

| Key | Action |
| --- | --- |
| Ctrl+1 / Ctrl+2 | Text / Hex |
| ↑ ↓ | Select the previous or next row |
| Space | Pause or resume |
| End | Follow the newest row |
| Esc | Clear the selection |

Source: https://www.plotune.net/docs/workspace/terminal
