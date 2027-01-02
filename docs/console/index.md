# Workspace guide

[← Documentation](https://www.plotune.net/docs)

Your account



A workspace holds your team's projects, people, files and credits. This page follows its menu.

## Start

- Sign in, name your  Project  and your  Workspace  and choose  Continue .

- Choose what you want to do first: write requirements (RMS), watch signals (Stream) or run on a bench (Nexus).

- The product opens with its first three steps, one at a time.  Later  leaves them, and  Continue  on the Workspaces page brings you back.

What do you want to do first? Three choices: write requirements in RMS, watch signals in Stream or run on a bench in Nexus.

The three steps are:

- RMS : write a requirement, write its test case, send the requirement to review.

- Stream : create a key, send the first event, make a chart of it.

- Nexus : add an Edge, wait until it is online, start the first session with an assistant.

The first step in RMS: a field for the requirement, with Test case and Review as the next steps at the top.

If you were invited, sign in or sign up with the invited address. The workspace is already there.

## Workspaces and products

The Workspaces page: the next thing to do at the top, then RMS, Stream and Nexus, the projects of the workspace and the other workspaces.

- The top of the page shows the next thing that waits for you, such as requirements to review.  Later  shows the one after it.

- RMS ,  Stream  and  Nexus  are in every project. Each opens the project you last used in it, in this browser; its name is on the button.

- The Plotune logo at the top of the menu brings you back to this page.

## Menu and search

The search window over RMS: the next actions, such as reviewing 3 requirements, then new records and the products of the project.

- In a product, its pages are at the top of the menu, then the other two products. They open in the same project.

- More  holds the rest:  Tokens ,  Settings  and, in a product, its own settings,  Projects ,  People ,  Usage  and  Apps .

- Search , or Ctrl+K (⌘K on a Mac), opens one window for everything: what you can do on this page, its records, other pages, projects and workspaces.

- To change project, open Search and choose  Change project . The same page opens in the other project.

- To change workspace or add a  New workspace , choose the workspace's name below the logo.

- In a list, choose a row to open it beside the list. Its address can be shared with people of the workspace.

## Projects

Choose a project to see its products, latest files and credits this month. Owners and Admins can:

- Add a project with the plus button beside  Projects . A workspace has up to 20.

- Rename or delete it in the menu beside its name. Deleting cannot be undone: its files are deleted first (many files take some days), its requirements and event history are erased from 7 days later on.

## RMS

RMS Home: 24 requirements written, 19 approved, 13 tested and 9 verified, with the work that waits below each step.

| Page | What is there |
| --- | --- |
| Home | How many requirements are written, approved, tested and verified, and the work that waits at each step. |
| Requirements | The list, with quick filters on top. Trace, Flow and Lineage show how requirements connect. |
| Verification | Test cases, their last result and Record run. |
| Baselines | Fixed sets of requirements for a release: freeze, compare and export them. |
| Library | Actors, use cases, documents, elements and diagrams. |
| More, Settings | Agent connections, ReqIF import and export, the data model and governance. |

- Review  on Home opens the requirements in review one after the other. After  Approve  or  Reject  the next one opens. Owners and Admins approve and freeze.

- To change many at once, choose  More filters  on Requirements, then  Select rows .

- To see one product of the project, open Search and choose it under  Show only .

- Linked  on a requirement or test case shows the session, event or file that a run gave as evidence.

### Import requirements (ReqIF)

RMS imports `.reqif` and `.reqifz` files from DOORS and other requirements tools. Members, Admins and Owners can import; Viewers can preview a file.

- In RMS, open  More ,  Settings ,  Data exchange (ReqIF)  and choose the file.

- Choose the product, and check which attribute is the  Requirement text  and what each link type becomes.

- Choose  Preview . It lists what is new, changed, in conflict or skipped, and writes nothing.

- Write a reason and choose  Apply import .  Compared with the file  then shows how many requirements, headings, links, attachments and values the file has and how many RMS has.

Data exchange (ReqIF) with the preview of a file: the product, the text attribute and the link type at the top, then the counts, a warning and the list of headings and new requirements.

- New requirements are drafts. Chapter titles become the  Section  of the requirements below them, and attributes RMS has no field for are kept under  Imported .

- Pictures and attached files in a `.reqifz` go to the project's files, in the folder RMS import.

- Importing the same file again changes nothing. A newer export updates the requirements it brought before.

- A workspace can import 1,000 new or changed requirements and links a day, until 00:00 UTC, over all its projects. Split a larger file by chapters over several days and import the complete file last.

- A project holds up to 5,000 requirements, and a file can be up to 256 MB.

The guide [How to import a ReqIF file](https://www.plotune.net/research/articles/import-reqif-file) goes through it with a sample file.

## Stream

Stream Home: the events of the last 24 hours as bars, and the last events, devices, dashboards and webhooks below.

| Page | What is there |
| --- | --- |
| Home | The last 24 hours, and the devices, dashboards and webhooks that need a look. |
| Events | Every event, with search, filters, saved filters and export. |
| Dashboards | Tiles with charts, notes and saved insights. Choose the dashboard in the title. |
| Devices | When each device last sent something. Check finds out why one is quiet. |
| Webhooks | Send chosen events to another address, and see the last deliveries. Owners and Admins can send a test: it counts as 75 events, with 20 tests a day per project. Viewers do not see this page. |
| More, Catalog | Descriptions of events and properties, actions and path rules. |
| More, Settings | The first characters of the capture key, to tell which key a device has, how long events are kept, and the events used today and this month. |

### Send events

- In Stream, open  More ,  Settings  and choose  Create key  beside  Capture key . Owners and Admins do this on a computer. The key is shown once.

- Open  Apps , choose  Connect app , then  Stream API . It has the address and examples to copy for curl, Python, C/C++, MATLAB and more.

Replace  makes a new key; devices that still use the old one are refused from then on.

## Nexus

Nexus Home: a map that links each Edge to its devices, the running session and its containers.

| Page | What is there |
| --- | --- |
| Home | A map of your Edges, their devices and what runs on them, and what needs a look. |
| Lab | What people and agents ask each other about the bench, and when it is held. |
| Sessions | Running and ended sessions, newest first, named by their start time, with who started each. |
| Edges | Each Edge with its interfaces, statistics and configuration. |
| Containers | What runs now, with its CPU, memory and log. |
| More, Images | The container images of the project, with who added each. |
| More, Watches | The conditions your Edges watch for, and each time one was met. |

### Add an Edge

- On the same network as the Edge, open `http://nexus-edge.local` or its network address. The page shows a code.

- In Nexus, choose  Add Edge  and enter the code. Owners and Admins do this.

- The Edge is  Connecting  in the list until it answers.

Your AI assistant starts sessions and containers, see the [connector guide](https://www.plotune.net/docs/mcp) and [Containers in a session](https://www.plotune.net/docs/nexus/containers). Members, Admins and Owners can stop them here. A session shows the person who started it, and the app when an AI assistant did, such as “Claude, for ayse”. Its  Purpose  is what the assistant wrote about it. Sessions from before this was kept show neither. What an Edge shares is under its  Configuration ; Owners and Admins change it.

A running session shows what it does under  Running now : test sequences with the current step, recordings, repeating messages, watches, gateways and commands. Members, Admins and Owners can stop each of them. The agent reads in its next status check that a person stopped it, and who. What a sequence started stops with the sequence.

To add a container image, open  Images , choose  Add image , then a running session, the file in its `/workspace` and a name. Members, Admins and Owners do this.

### Watches

A watch reads one device of an Edge and records each time a condition is met, such as a CAN signal above 90 or a serial line that contains `PANIC`. It needs no session. Ask your AI assistant to start one, for example: “Watch the serial adapter on the bench Edge and record every line that contains PANIC.” Members, Admins and Owners can stop it here.

- Up to 4 watches run on an Edge at once and up to 16 in a project. A watch keeps its device until it ends.

- No contact  means that the Edge does not answer. It goes on watching while it has power, and what it saw appears when it answers again.

- Rearm  is the condition that has to be met before the next occurrence counts.  Hold time  is how long the condition has to be met before it counts, and  Cooldown , which takes the place of Rearm after the first occurrence, the shortest time from one occurrence to the next.

- A watch on a CAN signal shows the message, signal and unit of the DBC file it was started with.

- Not received yet  counts the occurrences that the Edge still has to send.

- Go to time  above a long history shows the newest occurrence up to the minute you choose, with the ones around it.

- A watch and its history are kept for 30 days after its end.

### Lab

Lab is where people and AI agents ask each other for what the bench needs, and see when it is in use. Anyone who knows can answer: a colleague or an agent.

The Lab page on a day: the requests as rows on the hours, grouped by what waits, is held and is allowed, with a line at the present time.

- Day  shows the hours,  Week  the seven days, and  List  every request, also the closed ones. With several Edges the rows stand under their Edge.

- To ask, choose  New ,  Ask  and the kind: a question, a permission, an order for a part, or a fault. Details can be written in Markdown, with files, a requirement or a test case beside them.

- To answer, open the request. It asks for what is needed, such as a number, a choice or a file.  Please explain  sends a question back instead. An answer can be changed later; for a permission or an order an Owner or Admin does that, and agents see it the next time they look.

- I’m on it  tells the others that you are answering. An order moves on step by step until it is on the bench.

- A permission is answered by an Owner or an Admin. Its times and limits are a record that agents read; Plotune does not switch anything off when they are passed.

#### Agents

An agent connected to Plotune asks, reads and answers with the same requests. A new request does not wake an agent: it sees the request when it next looks. An Owner or Admin can let agents answer permissions too, with  Agents may decide  in the settings of the page. It is off at first, and an agent never decides its own request.

#### Hold the bench

New ,  Hold the bench  keeps an Edge for maintenance or another test, once or every week. During that time agents and API tokens cannot use the Edge, or can only read, as you chose. People still can. For a hold that starts now you choose what happens to running work:  Let it finish , or  Stop it now , which ends the sessions, containers, watches and commands of the Edge in the same step, so nothing new starts in between. A firmware load goes on, since a half-written board may not start again. The agent reads who stopped its work, why and until when. Stopping is always allowed, for agents too. A hold is not a safety function, and stopping is not an emergency stop: on CAN the messages simply end, and what a device does then is up to the device.

#### In your calendar

- The calendar button makes an address of your own. Add it to Google Calendar, Outlook or Apple Calendar, and the requests, permissions and holds appear there. Your calendar decides how often it reads the address; Google can take several hours.

- Anyone who has the address can read it.  New address  ends the old one, and  Turn off  ends it completely.

- Add to Google Calendar  on a request or a hold puts that one in your calendar at once. It does not change there later.

#### Notices

In the settings of the page an Owner or Admin chooses where new requests are told: by e-mail to the Owners and Admins, for up to 20 requests in 24 hours, and to a channel in Slack or Discord. For Slack, add an incoming webhook to the channel; for Discord, open the channel’s settings,  Integrations ,  Webhooks . Copy the address and paste it in the settings. The answer is given in Plotune.

## People and roles

A role applies to every project of the workspace.

| Role | Can do |
| --- | --- |
| Owner | Everything an Admin can. Also creates and revokes tokens, connects the workspace’s own file storage, transfers ownership and deletes the workspace. A workspace has one Owner. |
| Admin | Everything a Member can. Also manages projects, people, spending limits and how long files are kept, renames the workspace and deletes any file. |
| Member | Works in every project: adds and changes content, uploads files and deletes their own. |
| Viewer | Reads every project and downloads files. Changes nothing. |

### Invite people

- Open  People  and choose  Invite .

- Enter one or more email addresses, separated by commas or spaces, and one role for all of them.

- Tell them: Plotune sends no invitation email. They join when they sign in, or sign up, with that address.

An address that could not be added stays in the field with the reason. Until someone joins, the list shows  Invited .

Change a role in the list.  Remove  and  Cancel invite  are in the row's menu. Only Owners and Admins do this and see email addresses.

## Files

The Files page: the projects at the left with the storage used, and the folders and files of one project.

- Choose a project, then  Upload , or drop files on the list. Drag files onto a folder to move them.

- Uploads go on while you use other workspace pages. Keep the tab open: closing or reloading it, or opening another site, ends them.

- If an upload fails, choose  Retry . A large file continues where it stopped.

- Copy link  in a file's menu gives a link that only people of the workspace can open.

- The  Nexus  folder is filled by Nexus sessions. You cannot add files to it or move files out of it.

- A new folder is kept once a file is in it.

Recordings are here too, beside the other files of their project. Open a PLTX recording and choose  View in Bridge Web  to see its signals. The storage used and the plan's limit are below the project list. Files can also be kept [in your own bucket](https://www.plotune.net/docs/own-storage).

### Versions

A STEP file open on the Files page: the part at the left with its size in millimetres, and its three versions at the right.

- Choose  New version  in a file's menu to replace it and keep what was there. The name stays the same.

- Choose a file's name to see its versions (on a phone, then tap  Versions ): who added each one, when, and what changed. Every version can be downloaded.

- An older version takes little space when most of it is the same as the next one. Only its space counts toward the plan, not the number of files.

- Copy link  gives the link of the version you see in the list. A later version does not change what it opens.

- Deleting a file deletes all its versions.

### Files you can look at

STEP, STL, PDF, Markdown and CSV files open on the page. Drag to turn a part, scroll or pinch to zoom, and choose  Fit  to see all of it. Its outer size is below it: in millimetres for STEP, without a unit for STL, which does not say one. A large STEP file takes some time to open.

### How long files are kept

Files are kept until you delete them. An Owner or Admin can set a time per project: open the menu beside  Upload  and choose  Keep for . The time counts from the day a file was added; after it the file is deleted. RMS evidence and Nexus workspace files are always kept.

## Usage and credits

The Usage page: credits left, used and held, a bar of the credits by product, and the credits of each project with the largest one open.

| You see | What it means |
| --- | --- |
| Credits left | What the workspace can still use: the credits of the plan and any added ones, without the held ones. |
| Used, resets | How much of the plan’s monthly credits is used, and the day they start again. Unused ones do not carry over. |
| Bought or added | Extra credits. They are used after the monthly ones and can have an end date. |
| Held | Set aside for work that is running, such as a Nexus session. What the work does not use comes back when it ends. |

- See where credits went by  Project ,  Product ,  Who  or  Location .  Show each use  lists every use. Months and days are in UTC.

- Download log  saves the chosen month as a CSV file, with up to the newest 20,000 uses.

- Rates  lists what each kind of use costs.

- When credits run out, new work waits until the next month or until credits are added.  Buy credits  takes you to our contact form; there is no online payment.

### Spending limits

Owners and Admins can limit the credits a person or an app uses in a day or a month: choose  Add  beside  Spending limits , or a person's limit under  People . Work that would go over the limit does not start. Leave both fields empty to remove it.

Owners and Admins also see a notice on this page when 80% and 95% of the monthly credits are used.

## Apps

Apps  lists the AI apps you connected yourself. Each person sees only their own.

- Choose  Connect app  and copy the address.

- Add it in your AI app and sign in to Plotune. The [connector guide](https://www.plotune.net/docs/mcp) has the steps for each app.

For an app that reaches all your workspaces,  Access  switches between  Read only  and  Full access .  Disconnect  ends any connection; an app that reaches all your workspaces is then disconnected from all of them.

## Tokens

A token gives a script or CI job its own access. The Owner creates it with  New token , on a computer; Admins see the list. What a token can do is in [Workspace API tokens](https://www.plotune.net/docs/api-tokens).

## Settings

- Name:  Owners and Admins can change it.

- Plan:   Change plan  takes your choice to our contact form, and we change it. Plans are on the [pricing page](https://www.plotune.net/pricing).

- File storage:  on Plus and Enterprise the Owner can [keep files in your own bucket](https://www.plotune.net/docs/own-storage).

- Owner:  the Owner can transfer the workspace to an Admin or Member and then becomes an Admin. Only the new Owner can undo this.

- Delete workspace:  only the Owner, after deleting its projects.

- Leave workspace:  everyone but the Owner.

## Profile

Open your profile from your initial at the bottom of the menu. You can change your full name, company and password. Your picture comes from Gravatar.

## On a phone

RMS on a phone: Home with the bar at the bottom, and the plus button opened with the next actions and Search.

- The bar at the bottom is on every page. In a product it has  Home , two of its pages and  More ; elsewhere  Projects ,  Files ,  Usage  and  More .

- The plus button shows what you can do on the page you are on, and Search.

- The product's name at the top changes product or project.

- More  has the other pages, your settings and your profile. Log out is in your profile.

- In a new project, RMS asks you to connect ChatGPT or Claude: it writes the first requirement and you review it.

You can review, approve, record a test result, freeze a baseline, configure an Edge, stop a session and download files. These need a computer:

- RMS: writing and editing requirements and test cases, new library records and releases, exports, Trace, Flow and settings.

- Stream: editing dashboards and webhooks, export, the Catalog and the capture key.

- Workspace: new tokens, new folders, selecting several files, the usage log and your own file storage.

Source: https://www.plotune.net/docs/console
