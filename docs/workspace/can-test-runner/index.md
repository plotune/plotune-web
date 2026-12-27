# CAN Test Runner

A tool to run the CAPL programs and test modules of a CANoe project on a simulated CAN bus: opening a project, outcomes, trace, output and what is not supported.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Tools

## What it is for

 

The CAN Test Runner opens a CANoe project and runs its CAPL programs and test modules on a simulated CAN bus, on your computer. It needs no interface, no device and no account, and nothing is uploaded. It is a  tool : a canvas that holds one full-size CAN Test Runner panel.

 

It is in Bridge Web. The desktop application gets it with its next release.

 

## Opening a project

 

- New canvas  (the  +  after the canvas tabs, or `Alt+N`), then  CAN Test Runner  under  Tools .
 
- Or in the command palette (`Ctrl+K`):  New tool: CAN Test Runner .

 

Then  Open  (`Ctrl+O`) and choose the folder that holds the configuration (`.cfg`) with its databases and programs.  Open ZIP  takes a ZIP of that folder. You can also drop the folder or the ZIP on the panel.

 

When the folder holds several configurations, choose one under  Project › Configuration  in the right column.

 

| Read from the project | Files |
| --- | --- |
| Configuration | .cfg |
| CAN databases | .dbc |
| Programs of nodes and test modules | .can, .cin |
| Test environments | .tse |
| XML test modules | .xml, .vxt |
| System variables | .vsysvar, .xml |
| Diagnostic descriptions | .cdd |

 

## The panel at a glance

 

The CAN Test Runner after a run: the panel bar with interior-light.cfg, 1 passed, 2 failed and a red Failed label; three test cases in the tree on the left; the steps of LIGHT-1 with the failed step No answer within 150 ms and the CAPL program in the middle; the facts of the test case and the project on the right.

 

The panel bar shows the configuration, the counts and the outcome, then the views  Tests ,  Trace  and  Output , and  Run ,  Open ,  Save  and  More .

 

- Left:  the test modules with their test cases, or the nodes. The search box finds both.
 
- Middle:  the test cases of a module or the steps of a test case, and the program below.
 
- Right:  what is missing or failed, facts of the selected item, and the project.

 

## Running tests

 

Run  (`Ctrl+Enter`) runs every included test module. The same button stops a run.

 

To run one module, press the run button on its row, or right-click it:

 

| Menu item | What it does |
| --- | --- |
| Run only this | Runs this module alone. |
| Leave out of runs, Include in runs | Takes the module out of Run, or puts it back. |
| Include all in runs, Leave out all | The same for every module. |

 

With no test module included,  Run  runs only the nodes, for the  Simulated time  set in the right column (up to 600 s).

 

The run is in simulated time: a wait of 10 seconds in a test does not take 10 seconds. The simulated bus always runs at 500 kbit/s; the rate in the project is not read.

 

## Reading the outcome

 

| Outcome | Meaning |
| --- | --- |
| Passed | Every test case that ran passed, and the run was complete. |
| Failed | At least one test case failed. |
| Inconclusive | A test case came to no clear verdict. |
| Incomplete | The project uses something that is missing or not supported. Passed tests prove nothing yet. |
| Error | The run stopped with an error. |
| Finished | A run without tests ended. |

 

Test cases that no program calls are counted as  not run . Click a red or yellow outcome to go to its first cause.

 

An incomplete run: the yellow Incomplete label in the panel bar, the test case DOOR-1 passed in grey, LIGHT-1 and LIGHT-2 inconclusive, and on the right Missing or failed: function sysExec, 2 times, Light.can:23.

 

Missing or failed  in the right column lists each cause, how often it was met and its place. Click the place to go to the line in the program.

 

## Trace and Output

 

- Trace  lists every frame on the simulated bus with its time, channel, identifier, name, sender, length and data.
 
- Output  lists what the programs write with `write`. The first 5,000 lines are kept.

 

More › Add frames to Sources  adds the frames of the run as a log, so you can plot their signals in an [Oscilloscope](https://www.plotune.net/docs/workspace/oscilloscope) or read them in a [Trace](https://www.plotune.net/docs/workspace/trace).

 

## Changing a program

 

Type in the program and run again: the next run uses the changed text. A dot marks changed files.

 

Save  (`Ctrl+S`) writes the changed program. Bridge Web downloads a copy; it cannot write into your folder.  More › Discard changes  brings the opened text back. XML test modules, and programs whose text encoding cannot be written back, are  Read only .

 

## What it does not do

 

- It sends nothing to a real CAN bus or device.
 
- LIN, FlexRay, MOST and J1939 are not supported.
 
- CAPL DLLs, .NET code, test units (`.vtuexe`), encrypted files and CANoe panels do not run.
 
- Replay blocks and interactive generators of a configuration are not run, and the tool does  not report  them. A project that relies on them lacks their frames.

 

It has not been compared side by side with a CANoe installation. Use it to find mistakes early and to run tests where CANoe is not at hand, and keep your release tests in the tool your process names.

 

## A worked example

 

The guide [Run CAPL tests in the browser](https://www.plotune.net/research/articles/run-capl-tests-in-the-browser) opens a small sample project, finds a failing test, corrects the program and runs it again.

Source: https://www.plotune.net/docs/workspace/can-test-runner
