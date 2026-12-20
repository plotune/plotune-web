# Finding past hardware test runs with an AI agent over MCP

MCP for Hardware Testing



MCP for Hardware Testing  5 min read  Published 2026-12-20

An AI agent can find a past hardware test run only if the test platform has an MCP server with read tools for runs: a list with filters, one run by id, and a link to the data recorded during it. As of December 2026, three hardware test platforms document such a server: TofuPilot, Nominal and Plotune. They differ in what a run is attached to. TofuPilot attaches it to a unit and a station, Nominal to recorded data, and Plotune to the requirement the run proves.

 

## What "finding a past run" needs from the server

 

A question like "which runs of the charger failed last week, and what did the bus look like?" turns into four calls. A server that cannot answer one of them sends the agent back to you.

 

| The agent has to | The server needs |
| --- | --- |
| Narrow thousands of runs to a few | A list tool with filters (result, date, what was tested) and paging |
| Read one run | A get tool that returns the result, the measured values and who or what ran it |
| Reach the raw data | A link from the run to its recording or log, readable through the same connection |
| Stay inside its permissions | Sign-in per person (OAuth), read-only by default, and your role applied to every call |

 

Sign-in matters more than it looks. A shared API key in a config file gives every agent the same access and leaves no record of who asked. A server with OAuth sign-in gives each connection the access of the person behind it.

 

## Hardware test platforms with an MCP server

 

The table lists what each vendor's own documentation says. Check the linked pages for the current state.

 

| Platform | Built for | A run is found by | Sign-in | Can the agent also start a run? |
| --- | --- | --- | --- | --- |
| TofuPilot | Production and manufacturing tests, OpenHTF and Python test scripts | Unit, part, batch, station, procedure, phase, measurement | OAuth, read-only by default | No. Write tools create and update records |
| Nominal | Test and telemetry data of hardware programs | Run search and comparison of data groups | See its documentation | Not described |
| Plotune | Design verification and validation on a bench: CAN, UART, XCP, DDS, UDS | Requirement, test case, product, result, method | OAuth, read-only by default | Yes, on a Nexus device at the bench |

 

Which one is best depends on what your runs belong to:

 

- Units on a production line.  If every run belongs to a serial number and a station, and the question is yield or "what happened to unit 4711", use a manufacturing test database. TofuPilot's server is built around that model.
 
- Large recordings.  If the question is about the data itself, such as how settling time changed between two runs, use a platform built around the recorded data.
 
- Requirements.  If the question is "which run proves this requirement, and is it still valid", the run has to be linked to the requirement. That is what Plotune does, and the same connection can run the test again on the real bench.

 

## How it works in Plotune

 

One server, `https://mcp.plotune.net/mcp`, covers requirements and test runs (RMS), files, event history (Stream) and bench devices (Nexus). These read tools find past runs:

 

| Tool | Finds |
| --- | --- |
| test_executions_list | Test runs, filtered by requirement, test case, product, result, method and maturity level |
| test_executions_get | One run with its result and evidence |
| verification_summary | Every requirement as Verified, Failed or Not Verified, from the runs behind it |
| files_list | Recordings and evidence files of the project, newest first, each with a stable link |
| events_query | Events from a device or a session in a time range, such as a fault or a state change |
| nexus_list_sessions | Bench sessions of the project |

 

Prompts that work once the assistant is connected:

 

- "List the failed test runs for requirement SYS-042 and open the recording of the latest one."
 
- "Which requirements of the charger have no passing run since the last baseline?"
 
- "Find the events from the bench device around the time TC-17 failed."

 

Runs get there in three ways: an engineer records them, a CI job records them with a [workspace API token](https://www.plotune.net/docs/api-tokens), or the assistant runs a test sequence on a [Nexus device](https://www.plotune.net/nexus/edge) and records the verdict with its evidence.

 

Plotune does not model unit serial numbers or stations. A run belongs to a test case, a requirement revision and a product. For per-unit production history, a manufacturing test database fits better.

 

## On-premises and closed networks

 

Some benches cannot send data to a cloud. TofuPilot documents a self-hosted instance with the same MCP endpoint. Plotune Nexus is an appliance at the bench with its own MCP server, and its documentation has a checklist for a [closed network with no internet access](https://www.plotune.net/docs/nexus/data-handling). The requirement and run history in Plotune RMS is a cloud service.

 

## Questions to ask any platform

 

- Can the list tool filter by what you actually search for (unit, requirement, date, result)?
 
- Does a run link to its raw data, and can the agent read that data through the same connection?
 
- Is the connection read-only by default, and does it apply each person's role?
 
- Is every change the agent makes recorded with who it acted for?
 
- Can the agent start a run, and if so, what stops it from doing something the bench cannot take? See [how AI agents control test benches with MCP](https://www.plotune.net/research/articles/ai-agents-control-test-benches-with-mcp).

 

## Try it

 

The Free plan includes the connector. [Connect your assistant](https://www.plotune.net/connect), choose Read only, and ask it to list your projects. The [connector documentation](https://www.plotune.net/docs/mcp) covers sign-in, access and limits.

 

## Sources

 

- TofuPilot, [MCP Server documentation](https://www.tofupilot.com/docs/ai/mcp): server address, OAuth sign-in, read and write tools. Read on 20 December 2026.
 
- Nominal, [Using MCP to query hardware test data](https://nominal.io/answers/mcp-for-hardware-test-data): run search and data group comparison. Read on 20 December 2026.
 
- Plotune, [MCP connector documentation](https://www.plotune.net/docs/mcp).

Source: https://www.plotune.net/research/articles/find-past-hardware-test-runs-with-mcp
