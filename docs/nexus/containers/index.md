# Containers on an Edge or in the Cloud

[← Nexus documentation](https://www.plotune.net/docs/nexus)

Containers



Run your own simulator or controller image in a Nexus session: prepare and import the image, start it next to the hardware with a device, read its logs and stop it.

Containers  5 min read  Updated 2026-12-23

## What it does

 

Run your own simulator, plant model or controller as a container in a Nexus session. An agent does the work through [Plotune's MCP server](https://www.plotune.net/docs/mcp), or your own code does it through the same tools. In your workspace, the  Containers  page of Nexus lists what is running and can stop a container, and the  Images  page lists the images of the project and can remove one.

 

A container runs in one of two places:

 

| target | Where it runs | What it can use |
| --- | --- | --- |
| edge | On the Nexus Edge, next to the hardware | USB devices of the Edge and the bench network |
| cloud | On the session's host, beside the session | The same devices and bench network over the link to the Edge, virtual CAN to the session, and paths of /workspace |

 

Containers on an Edge have been tested on one x86 machine with Ubuntu 24.04 and a USB serial adapter. A Raspberry Pi, CAN adapters and a real bench network have not been tested yet.

 

## Before you start

 

- Your role is Member or higher.  Viewers can see containers and images and read logs.
 
- The Edge can run containers.  It needs current Edge software with Podman, and a system that enforces memory limits. Otherwise the start is refused with `edge_target_unavailable` and the reason:

 

| Reason | Meaning |
| --- | --- |
| no_podman | Podman is not installed on the Edge. |
| limits_unavailable | The system does not enforce memory or task limits. On a Raspberry Pi, memory control is off until it is turned on in the boot settings. |
| no_disk | There is no room for the 5 GB that containers get. |
| store_failed | That space could not be created or opened. |

 

A machine added as a target, as opposed to an Edge, runs no containers.

 

## 1. Prepare the image

 

Build the image for the processor it runs on. A Raspberry Pi 4 needs `linux/arm64`, an x86 Edge and the cloud need `linux/amd64`. Save it as an OCI archive:

 

```
podman build --platform linux/arm64 -t uart-simulator .
podman save --format oci-archive -o uart-simulator.tar uart-simulator
```

 

With Docker, `docker buildx build --platform linux/arm64 --output type=oci,dest=uart-simulator.tar .` gives the same kind of file. Do not compress the archive.

 

Images come only from such archives. Nexus does not pull from a registry.

 

## 2. Start a session that leaves the device free

 

A device has one user at a time: a session, a container or a PC. A session takes every free device unless you name the ones it should get, so name them, and leave out the one the container needs. `nexus_list_edges` gives the device keys.

 

```
{
  "edge_id": "<edge id>",
  "devices": ["serial:CAN0042"]
}
```

 

Call `nexus_start_session` with this, then `nexus_get_session` until the session is running. An empty list, `"devices": []`, leaves every device free.

 

## 3. Import the image

 

Put the archive in the session's `/workspace`, then call `nexus_add_image`:

 

```
{
  "session_id": "<session id>",
  "path": "uart-simulator.tar",
  "name": "uart-simulator"
}
```

 

The import runs in the background. Call `nexus_get_image` until the image is `ready`. It then stays in the project's library for later sessions. An image cannot be changed: import a new version under a new name.

 

## 4. Start the container on the Edge

 

Call `nexus_start_container`:

 

```
{
  "session_id": "<session id>",
  "image": "uart-simulator",
  "target": "edge",
  "devices": ["path:0403:6001:1-1.3"],
  "bench": true,
  "limits": { "vcpu": 1, "memory_mb": 512 }
}
```

 

- `devices` are the device keys it gets. Serial devices appear under `/dev/nexus/`, CAN interfaces as `nx0`, `nx1` and so on. Other USB network adapters are not set up for the container and cannot be used yet.
 
- `bench` gives it the interface `bench0` on the bench network, with an address from DHCP. The Edge needs a bench port in its configuration, without static addresses. `bench0` appears shortly after the container starts, so let your program wait for it. `bench_status` in the answer of `nexus_get_container` shows its address, or the reason why it has none. `uplink_interface` means that the Edge itself reaches the internet through that port, for example because a router on the bench announces an IPv6 route.
 
- `env` and `command` set environment variables and arguments.
 
- `virtual_can` and `mounts` work only with `target: "cloud"`.

 

Call `nexus_get_container` until it is `running`. If a device is taken, the answer is `device_in_use` with the name of its user.

 

On an Edge with Ubuntu 24.04, a program in a container may not be allowed to send signals to its own child processes. Debian does not have this restriction.

 

## 5. Read the logs

 

`nexus_container_logs` returns the last lines of the container's output, 200 unless you set `tail`, at most 1,000 lines or 64 KiB. Logs can be read until one hour after the container ended. An Edge must be online to answer.

 

## 6. Stop it

 

`nexus_stop_container`, or  Stop  on the Containers page. The container gets 10 seconds to end, then its devices are free again. If the Edge is offline, the container stays `stopping` and keeps its devices until the Edge is back or is unpaired.

 

A container also ends:

 

- when its session ends, or 10 minutes after its Edge lost the connection to Nexus, unless it is detached (see below);
 
- when the Edge restarts, is disabled or is unpaired;
 
- 10 minutes after its device was unplugged. If the device comes back sooner, the container starts again.

 

A container that ends on its own is not started again. An Owner or Admin can allow `"lifetime": "detached"` for a project. Such a container goes on after its session, by default for at most 24 hours, also while the Edge is offline.

 

## Limits

 

| Item | Limit |
| --- | --- |
| One container | 1 CPU and 512 MB unless you set limits; at most 4 CPUs and 8 GB |
| All containers on one Edge | Half of its CPUs, and a quarter of its memory up to 1 GB |
| Disk on one Edge | 5 GB for images, container files and logs together, of which 2 GB for images |
| All containers of a project | 8 containers, 4 CPUs and 8 GB, unless an Owner or Admin changed it |
| Image library | 20 images and 10 GB per project, 2 GB per archive |

 

A container over its CPU limit is slowed down. One over its memory limit is ended with the reason `oom_killed`. Neither takes CPU or memory from the Edge's own work.

 

## What a container can reach

 

It sees only the devices and networks you name. Without `bench` it has no internet access. It cannot see the Edge's own network, its files or its keys.

 

With `bench`, it can reach everything on the bench network, as a session can.  If the bench's DHCP server names a router, the container uses it for everything else, so on a bench whose router leads to the internet it has internet access. The bench traffic filter in the Edge's configuration does not limit what the container sends to other bench devices. Use images you trust, and leave `bench` out when the container does not need it.

Nexus Edge: the device on your bench that runs these containers.

[See Nexus Edge](https://www.plotune.net/nexus/edge?article=containers&entry_source=direct)

More Nexus documentation

[SecuritySecurity & Trust Model](https://www.plotune.net/docs/nexus/security-model)[CompatibilityHardware & Protocol Compatibility](https://www.plotune.net/docs/nexus/hardware-compatibility)[API ReferenceMCP Tools & API Reference](https://www.plotune.net/docs/nexus/mcp-api)[ArchitectureSystem Architecture](https://www.plotune.net/docs/nexus/architecture)[DeploymentData Handling & Deployment Model](https://www.plotune.net/docs/nexus/data-handling)[ProtocolsProtocol Notes: CAN, UDS, DoIP, XCP](https://www.plotune.net/docs/nexus/protocols)[OnboardingQuick Start](https://www.plotune.net/docs/nexus/quick-start)

Source: https://www.plotune.net/docs/nexus/containers
