# Run CAPL tests in the browser, on a simulated CAN bus

CAN / ECU Testing



CAN / ECU Testing  6 min read  Published 2026-12-27

CAPL is the C-like language in which many ECU tests are written. It belongs to Vector's CANoe and CANalyzer, so a CAPL test usually runs only on a computer that has them. Often you want less than that: to see if a changed test still passes, or to read a colleague's test and watch what it does. The CAN Test Runner in [Plotune Bridge Web](https://bridge.plotune.net/) does this in a browser tab. It opens the project folder and runs the programs on a simulated CAN bus.

 

This guide takes a small project with a mistake in it, finds the failing step, corrects the program and runs it again. Nothing is installed and nothing is uploaded: the page reads the files on your computer.

 

[Open Bridge Web](https://bridge.plotune.net/) [Sample project (ZIP)](https://www.plotune.net/research/interior-light-capl.zip)

 

## The sample project

 

The sample is an interior light that follows the driver's door. It has one CAN database, two simulated nodes and one test module:

 

| File | What it does |
| --- | --- |
| interior-light.dbc | Three messages: DoorState, LightState and DoorCommand |
| Nodes/Door.can | Sends DoorState every 50 ms and follows DoorCommand |
| Nodes/Light.can | Sends LightState some time after the door changed |
| Tests/LightTests.can | Three test cases for the door and the light |

 

This is the test case that matters here. It opens the door, waits for the door's message, then gives the light 150 ms (`cMaxDelay`) to answer:

 

```
testcase TcLightOn()
{
  testCaseTitle("LIGHT-1", "The light goes on when the door opens");
  moveDoor(1);
  if (testWaitForMessage(DoorState, 100) == 1)
    testStepPass("door", "The door reports its state");
  if (testWaitForMessage(LightState, cMaxDelay) == 1)
    testStepPass("light", "The light answered in time");
  else
    testStepFail("light", "No answer within %d ms", cMaxDelay);
  testWaitForTimeout(200);
}
```

 

The project is made up for this guide and released under CC0 1.0. Its configuration file is written by hand and holds only the parts that the CAN Test Runner reads, so do not expect it to open in CANoe.

 

## Step 1: open the project

 

Open [bridge.plotune.net](https://bridge.plotune.net/), press `Ctrl+K`, type  CAN Test  and choose  New tool: CAN Test Runner . Choose  Open ZIP  and pick the sample. For a project of your own, choose  Open  and pick the folder with the `.cfg` file, or drop the folder on the page.

 

The CAN Test Runner with interior-light.cfg open: 3 tests, 2 nodes, 1 database, No problems. The test cases TcDoorCycle, TcLightOn and TcLightOff are listed as Not run, with the CAPL program LightTests.can below.

 

The bar at the top says what was found: 3 tests, 2 nodes, 1 database and  No problems . If a file is missing, this is where you see it.

 

## Step 2: run the tests

 

Press  Run  (`Ctrl+Enter`). The time is simulated, so the result is there almost at once: the run covers 1.05 s of bus time. One test passed and two failed.

 

Click  LIGHT-1  in the tree. The step table shows where it went wrong: the door reported its state at 0.300 s, and at 0.450 s the test gave up on the light.

 

Test case LIGHT-1, Failed. Step door passed at 0.300136 s: The door reports its state. Step light failed at 0.450136 s: No answer within 150 ms. The program below is scrolled to the test case TcLightOn.

 

## Step 3: look at the bus

 

A failed step says that the light did not answer in time. It does not say if the light answered at all.  Trace  does: it lists every frame on the simulated bus.

 

The Trace of the run: DoorState every 50 ms, DoorCommand at 0.250252 s with data 01, DoorState with the door open at 0.300136 s, and LightState from the node Light at 0.480256 s.

 

`DoorState` carries the open door for the first time at 0.300136 s. `LightState` follows at 0.480256 s. The light works, but it needs 180 ms and the test allows 150 ms.

 

## Step 4: correct the program and run again

 

Choose  Nodes , then  Light . The delay is in line 4 of its program:

 

```
const int cDelay = 180;   // ms from the door's message to the light
```

 

Change `180` to `80` and press `Ctrl+Enter`. All three tests pass.

 

The node Light with its program Light.can, cDelay changed to 80. The panel bar shows 3 passed and a green Passed label, and a dot that marks the unsaved change.

 

The dot beside the file name marks a change that is not saved.  Save  (`Ctrl+S`) downloads the changed program; put it into your project folder yourself, because a web page cannot write there.

 

In a real project, ask first which side is wrong. Here the limit of 150 ms was taken as the requirement, so the light had to change, not the test.

 

## When a run is incomplete

 

Real projects use more than a sample does. When a program needs something that the tool does not have, the run is marked  Incomplete  and is never shown as passed. For this picture, a call to start a Windows program was added to the light:

 

An incomplete run: 1 passed, 2 inconclusive. Missing or failed lists function sysExec, 2 times, at Light.can line 23.

 

Missing or failed  names the function and the line. Everything that depends on it is inconclusive until you take it out or replace it.

 

## What runs, and what does not

 

| Runs | Does not run |
| --- | --- |
| CAPL programs of simulated nodes | CAPL DLLs and .NET code |
| CAPL test modules, also from test environments (.tse) | Test units (.vtuexe) |
| XML test modules (.xml, .vxt), most steps and checks | Panels and encrypted files |
| Classic CAN on a simulated bus at 500 kbit/s | LIN, FlexRay, MOST, J1939 |
| Diagnostics with a .cdd description | A real CAN bus or device |

 

Three more limits to know:

 

- Replay blocks and interactive generators are not run, and the tool does not tell you.  If your project relies on them, their frames are missing from the run.
 
- The bus rate of the project is not read.  The simulated bus is always 500 kbit/s.
 
- It has not been compared side by side with CANoe.  Treat a pass here as an early check, not as release evidence.

 

So it does not replace a CANoe licence. It is useful before one is needed: checking a changed test, reading a project on a computer without the tool, or learning CAPL.

 

## In Bridge Web

 

The CAN Test Runner is one of the Tools of [Bridge Web](https://bridge.plotune.net/), free and without an account. Its [documentation](https://www.plotune.net/docs/workspace/can-test-runner) lists every outcome, menu and file type. To look at a recorded log instead of a simulated bus, see [how to decode a CAN log with a DBC file](https://www.plotune.net/research/articles/decode-can-log-with-dbc).

 

[Open Bridge Web](https://bridge.plotune.net/) [Sample project (ZIP)](https://www.plotune.net/research/interior-light-capl.zip)

 

CANoe and CANalyzer are products of Vector Informatik GmbH. Plotune is not affiliated with Vector.

Source: https://www.plotune.net/research/articles/run-capl-tests-in-the-browser
