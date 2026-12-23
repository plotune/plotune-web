import{t as e}from"./jsx-runtime-Wy9s6hX0.js";import{n as t}from"./lib-rkeVO_fE.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Note:i}=r;return i||a(`Note`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{children:`What it does`}),`
`,(0,n.jsxs)(r.p,{children:[`Run your own simulator, plant model or controller as a container in a Nexus session. An agent does the work through `,(0,n.jsx)(r.a,{href:`/docs/mcp`,children:`Plotune's MCP server`}),`, or your own code does it through the same tools. In your workspace, the `,(0,n.jsx)(r.strong,{children:`Containers`}),` page of Nexus lists what is running and can stop a container, and the `,(0,n.jsx)(r.strong,{children:`Images`}),` page lists the images of the project and can remove one.`]}),`
`,(0,n.jsx)(r.p,{children:`A container runs in one of two places:`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:(0,n.jsx)(r.code,{children:`target`})}),(0,n.jsx)(r.th,{children:`Where it runs`}),(0,n.jsx)(r.th,{children:`What it can use`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`edge`})}),(0,n.jsx)(r.td,{children:`On the Nexus Edge, next to the hardware`}),(0,n.jsx)(r.td,{children:`USB devices of the Edge and the bench network`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`cloud`})}),(0,n.jsx)(r.td,{children:`On the session's host, beside the session`}),(0,n.jsxs)(r.td,{children:[`The same devices and bench network over the link to the Edge, virtual CAN to the session, and paths of `,(0,n.jsx)(r.code,{children:`/workspace`})]})]})]})]}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:`Containers on an Edge have been tested on one x86 machine with Ubuntu 24.04 and a USB serial adapter. A Raspberry Pi, CAN adapters and a real bench network have not been tested yet.`})}),`
`,(0,n.jsx)(r.h2,{children:`Before you start`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Your role is Member or higher.`}),` Viewers can see containers and images and read logs.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The Edge can run containers.`}),` It needs current Edge software with Podman, and a system that enforces memory limits. Otherwise the start is refused with `,(0,n.jsx)(r.code,{children:`edge_target_unavailable`}),` and the reason:`]}),`
`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Reason`}),(0,n.jsx)(r.th,{children:`Meaning`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`no_podman`})}),(0,n.jsx)(r.td,{children:`Podman is not installed on the Edge.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`limits_unavailable`})}),(0,n.jsx)(r.td,{children:`The system does not enforce memory or task limits. On a Raspberry Pi, memory control is off until it is turned on in the boot settings.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`no_disk`})}),(0,n.jsx)(r.td,{children:`There is no room for the 5 GB that containers get.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`store_failed`})}),(0,n.jsx)(r.td,{children:`That space could not be created or opened.`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`A machine added as a target, as opposed to an Edge, runs no containers.`}),`
`,(0,n.jsx)(r.h2,{children:`1. Prepare the image`}),`
`,(0,n.jsxs)(r.p,{children:[`Build the image for the processor it runs on. A Raspberry Pi 4 needs `,(0,n.jsx)(r.code,{children:`linux/arm64`}),`, an x86 Edge and the cloud need `,(0,n.jsx)(r.code,{children:`linux/amd64`}),`. Save it as an OCI archive:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-bash`,children:`podman build --platform linux/arm64 -t uart-simulator .
podman save --format oci-archive -o uart-simulator.tar uart-simulator
`})}),`
`,(0,n.jsxs)(r.p,{children:[`With Docker, `,(0,n.jsx)(r.code,{children:`docker buildx build --platform linux/arm64 --output type=oci,dest=uart-simulator.tar .`}),` gives the same kind of file. Do not compress the archive.`]}),`
`,(0,n.jsx)(r.p,{children:`Images come only from such archives. Nexus does not pull from a registry.`}),`
`,(0,n.jsx)(r.h2,{children:`2. Start a session that leaves the device free`}),`
`,(0,n.jsxs)(r.p,{children:[`A device has one user at a time: a session, a container or a PC. A session takes every free device unless you name the ones it should get, so name them, and leave out the one the container needs. `,(0,n.jsx)(r.code,{children:`nexus_list_edges`}),` gives the device keys.`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-json`,children:`{
  "edge_id": "<edge id>",
  "devices": ["serial:CAN0042"]
}
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Call `,(0,n.jsx)(r.code,{children:`nexus_start_session`}),` with this, then `,(0,n.jsx)(r.code,{children:`nexus_get_session`}),` until the session is running. An empty list, `,(0,n.jsx)(r.code,{children:`"devices": []`}),`, leaves every device free.`]}),`
`,(0,n.jsx)(r.h2,{children:`3. Import the image`}),`
`,(0,n.jsxs)(r.p,{children:[`Put the archive in the session's `,(0,n.jsx)(r.code,{children:`/workspace`}),`, then call `,(0,n.jsx)(r.code,{children:`nexus_add_image`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-json`,children:`{
  "session_id": "<session id>",
  "path": "uart-simulator.tar",
  "name": "uart-simulator"
}
`})}),`
`,(0,n.jsxs)(r.p,{children:[`The import runs in the background. Call `,(0,n.jsx)(r.code,{children:`nexus_get_image`}),` until the image is `,(0,n.jsx)(r.code,{children:`ready`}),`. It then stays in the project's library for later sessions. An image cannot be changed: import a new version under a new name.`]}),`
`,(0,n.jsx)(r.h2,{children:`4. Start the container on the Edge`}),`
`,(0,n.jsxs)(r.p,{children:[`Call `,(0,n.jsx)(r.code,{children:`nexus_start_container`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-json`,children:`{
  "session_id": "<session id>",
  "image": "uart-simulator",
  "target": "edge",
  "devices": ["path:0403:6001:1-1.3"],
  "bench": true,
  "limits": { "vcpu": 1, "memory_mb": 512 }
}
`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`devices`}),` are the device keys it gets. Serial devices appear under `,(0,n.jsx)(r.code,{children:`/dev/nexus/`}),`, CAN interfaces as `,(0,n.jsx)(r.code,{children:`nx0`}),`, `,(0,n.jsx)(r.code,{children:`nx1`}),` and so on. Other USB network adapters are not set up for the container and cannot be used yet.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`bench`}),` gives it the interface `,(0,n.jsx)(r.code,{children:`bench0`}),` on the bench network, with an address from DHCP. The Edge needs a bench port in its configuration, without static addresses. `,(0,n.jsx)(r.code,{children:`bench0`}),` appears shortly after the container starts, so let your program wait for it. `,(0,n.jsx)(r.code,{children:`bench_status`}),` in the answer of `,(0,n.jsx)(r.code,{children:`nexus_get_container`}),` shows its address, or the reason why it has none. `,(0,n.jsx)(r.code,{children:`uplink_interface`}),` means that the Edge itself reaches the internet through that port, for example because a router on the bench announces an IPv6 route.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`env`}),` and `,(0,n.jsx)(r.code,{children:`command`}),` set environment variables and arguments.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`virtual_can`}),` and `,(0,n.jsx)(r.code,{children:`mounts`}),` work only with `,(0,n.jsx)(r.code,{children:`target: "cloud"`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Call `,(0,n.jsx)(r.code,{children:`nexus_get_container`}),` until it is `,(0,n.jsx)(r.code,{children:`running`}),`. If a device is taken, the answer is `,(0,n.jsx)(r.code,{children:`device_in_use`}),` with the name of its user.`]}),`
`,(0,n.jsx)(r.p,{children:`On an Edge with Ubuntu 24.04, a program in a container may not be allowed to send signals to its own child processes. Debian does not have this restriction.`}),`
`,(0,n.jsx)(r.h2,{children:`5. Read the logs`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`nexus_container_logs`}),` returns the last lines of the container's output, 200 unless you set `,(0,n.jsx)(r.code,{children:`tail`}),`, at most 1,000 lines or 64 KiB. Logs can be read until one hour after the container ended. An Edge must be online to answer.`]}),`
`,(0,n.jsx)(r.h2,{children:`6. Stop it`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`nexus_stop_container`}),`, or `,(0,n.jsx)(r.strong,{children:`Stop`}),` on the Containers page. The container gets 10 seconds to end, then its devices are free again. If the Edge is offline, the container stays `,(0,n.jsx)(r.code,{children:`stopping`}),` and keeps its devices until the Edge is back or is unpaired.`]}),`
`,(0,n.jsx)(r.p,{children:`A container also ends:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`when its session ends, or 10 minutes after its Edge lost the connection to Nexus, unless it is detached (see below);`}),`
`,(0,n.jsx)(r.li,{children:`when the Edge restarts, is disabled or is unpaired;`}),`
`,(0,n.jsx)(r.li,{children:`10 minutes after its device was unplugged. If the device comes back sooner, the container starts again.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A container that ends on its own is not started again. An Owner or Admin can allow `,(0,n.jsx)(r.code,{children:`"lifetime": "detached"`}),` for a project. Such a container goes on after its session, by default for at most 24 hours, also while the Edge is offline.`]}),`
`,(0,n.jsx)(r.h2,{children:`Limits`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{}),(0,n.jsx)(r.th,{children:`Limit`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`One container`}),(0,n.jsxs)(r.td,{children:[`1 CPU and 512 MB unless you set `,(0,n.jsx)(r.code,{children:`limits`}),`; at most 4 CPUs and 8 GB`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`All containers on one Edge`}),(0,n.jsx)(r.td,{children:`Half of its CPUs, and a quarter of its memory up to 1 GB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Disk on one Edge`}),(0,n.jsx)(r.td,{children:`5 GB for images, container files and logs together, of which 2 GB for images`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`All containers of a project`}),(0,n.jsx)(r.td,{children:`8 containers, 4 CPUs and 8 GB, unless an Owner or Admin changed it`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Image library`}),(0,n.jsx)(r.td,{children:`20 images and 10 GB per project, 2 GB per archive`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`A container over its CPU limit is slowed down. One over its memory limit is ended with the reason `,(0,n.jsx)(r.code,{children:`oom_killed`}),`. Neither takes CPU or memory from the Edge's own work.`]}),`
`,(0,n.jsx)(r.h2,{children:`What a container can reach`}),`
`,(0,n.jsxs)(r.p,{children:[`It sees only the devices and networks you name. Without `,(0,n.jsx)(r.code,{children:`bench`}),` it has no internet access. It cannot see the Edge's own network, its files or its keys.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:[`With `,(0,n.jsx)(r.code,{children:`bench`}),`, it can reach everything on the bench network, as a session can.`]}),` If the bench's DHCP server names a router, the container uses it for everything else, so on a bench whose router leads to the internet it has internet access. The bench traffic filter in the Edge's configuration does not limit what the container sends to other bench devices. Use images you trust, and leave `,(0,n.jsx)(r.code,{children:`bench`}),` out when the container does not need it.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};