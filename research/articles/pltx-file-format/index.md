# What is a PLTX file? Reading time series and CAN recordings

CAN / ECU Testing



CAN / ECU Testing  4 min read  Published 2026-12-17

A  PLTX file  is a binary recording of time-stamped signals. Plotune uses the `.pltx` extension. The format lets a chart ask for a specific signal over a specific interval, even when the recording contains thousands of channels.

 

Imagine a motor controller that briefly cuts torque at 12.4 seconds. You want to compare requested torque, measured current and the controller state. The first useful view might cover just 200 milliseconds. Reading every temperature sensor and every bus frame from the rest of the drive would delay that view.

 

## How a PLTX reader finds a signal

 

Three time series with a highlighted 200 millisecond interval around a torque drop, a current dip and a change of state

 

Illustrative signals. The shaded interval is the part of the recording under investigation.

 

- Open the catalog.  A channel has a name and can carry a unit and a list of numeric codes with text labels. A value of 2 might mean “Current limit”. The numeric code remains available for calculations.
 
- Locate the time interval.  The end of a completed file points to a list of time segments. The reader searches the segment boundaries and looks up the group containing the requested signal.
 
- Read the matching pages.  Each page index gives time bounds and separate byte ranges for timestamps and values. The reader decodes the overlapping pages and trims them to the requested interval.

 

The unit of transfer is a page. A query for a single sample can therefore read several neighbouring samples. A chart can reuse those samples from its cache when you pan a short distance.

 

## What is inside the file?

 

PLTX file layout showing a catalog, two committed segments, a root index and a footer. Arrows trace the lookup from the footer to a selected page.

 

A page holds up to 2,048 samples. Two channels sampled on the same clock can share a timestamp page within a segment. Each value page remains independent. A constant state can be stored once with a repeat count. A changing integer signal can use only the bits needed for its range. Other pages can use Zstandard compression or retain the original bytes.

 

A  commit  marks a completed segment. A reader following a recording can work from the last complete boundary while the recorder collects more samples. An interruption can still cost the samples waiting in memory. A completed recording adds a root index so the reader can jump directly to earlier segments.

 

For remote storage, an HTTP server supporting byte ranges can return just the requested regions. Requests still cost a network round trip. A local copy may be faster for an analysis that scans every channel.

 

## What happens to a short peak?

 

An optional overview divides time into bins. Each bin keeps the first, minimum, maximum and last sample in their original order. If a single current spike is the highest sample in its bin, it survives the reduction. A second, smaller spike in the same bin can disappear. Use the original samples to measure pulse width, count threshold crossings or establish event order.

 

In a local browser experiment with 1,048,576 synthetic samples, the first chart used 18,773 bytes with an overview and 6,368,282 bytes without one. Zooming into a narrow interval then took 83 ms with the overview and 24 ms with the full trace already cached. Those timings depend on the data, network and cache state.

 

## When should you use PLTX, MF4, BLF or CSV?

 

- PLTX  suits repeated investigation in Plotune, especially when you open a few signals at a time or move between long recordings and short events. Open a `.pltx` recording in [Plotune Bridge Web](https://bridge.plotune.net/?demo=e-drive) (the link opens a sample recording), select a signal in Variables and plot it in the Oscilloscope.
 
- ASAM MDF (MF4)  is a good interchange choice when other measurement tools need the original acquisition metadata, conversion rules or attachments. Keep the original MF4 when producing a smaller analysis copy.
 
- BLF or ASC  is useful for exchanging bus traces with CAN tools. Retain the trace and its matching database if you may need to decode the frames again. See [how to decode a CAN log with a DBC file](https://www.plotune.net/research/articles/decode-can-log-with-dbc).
 
- CSV  works well for a short, flat selection you want to inspect in a spreadsheet. Document the units and clock origin alongside the data.

 

PLTX can also hold raw CAN and CAN FD data frames. A physical signal alone cannot reconstruct every byte of its source frame. Check which tracks the recorder actually captured before using a file for protocol analysis. Keep the original bus log when error frames or remote requests matter.

Source: https://www.plotune.net/research/articles/pltx-file-format
