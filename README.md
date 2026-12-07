<p align="center">
  <img src="icon.svg" alt="Tang Key Server Logo" width="21%">
</p>

# Tang Key Server on StartOS

> Everything not listed in this document should behave the same as upstream
> Tang. If a feature, setting, or behavior is not mentioned here,
> the upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[Tang](https://github.com/latchset/tang) is a key server for network-bound disk encryption: an
encrypted Linux server unlocks itself at boot only while it can reach this server. This package
runs Tang on StartOS with its keys on a backed-up volume.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The package builds its own image and runs Tang as a single long-lived process, without
systemd.

| Property      | Value                                                                              |
| ------------- | ---------------------------------------------------------------------------------- |
| Image source  | Custom `Dockerfile`: Debian stable (slim) with Debian's `tang` and `jose` packages |
| Architectures | x86_64                                                                             |
| Entrypoint    | Custom, `/usr/local/bin/entrypoint.sh`                                             |

Subcontainers:

- `tang-sub` runs the key server for as long as the service is started. The entrypoint
  prepares the key directory as root, then drops to the unprivileged user `_tang` and starts
  `tangd` in standalone listening mode. Upstream's usual setup, systemd socket activation, is
  not used.
- `tang-thumbprints` exists only while the **Show Key Thumbprints** action runs. It mounts the
  volume read-only.

## Volume and Data Layout

All state is the Tang key pair set, kept on one volume.

| Volume | Mount point | Contents                                            |
| ------ | ----------- | --------------------------------------------------- |
| `main` | `/data`     | `keys/*.jwk`: the signing and exchange keys of Tang |

The entrypoint sets `/data/keys` to mode 0700 and every key file to mode 0400, owned by
`_tang`, on each start. Key files whose name starts with a dot are rotated-out keys: Tang no
longer advertises them but still answers clients bound to them. There is no database and no
`store.json`.

The entrypoint refuses to start when `/data` is not a mounted volume. Without that guard a
missing mount would produce fresh keys on every start and silently break every bound client.

## File Models

None. The package writes no configuration file; Tang has none. The only setting is the listening
port, passed in the environment variable `TANG_PORT`, which the package sets on every start.

## Dependencies

None.

## Network Access and Interfaces

The package exposes one interface, the Tang endpoint that Clevis clients call.

| Interface id | Type  | Port | Protocol   | Purpose                                          |
| ------------ | ----- | ---- | ---------- | ------------------------------------------------ |
| `tang`       | `api` | 7500 | plain HTTP | Advertisement (`/adv`) and key recovery (`/rec`) |

The port is bound without TLS on purpose. The Tang exchange is designed to be safe over plain
HTTP, and a client unlocking from its initramfs has no way to trust the StartOS root CA. The
package asks StartOS for external port 7500; the port StartOS actually assigned is the one
shown for the interface. Tang has no authentication: anyone who can reach the port and holds
a copy of a bound disk can unlock that disk, so reachability is the access control.

## Installation and First-Run Flow

There is no setup wizard and nothing to configure. On the first start the entrypoint finds no
keys and generates one signing key and one exchange key. On every later start it keeps the
keys it finds. The key thumbprints are written to the service log at each start.

## Actions

The package has one action, **Show Key Thumbprints** (`show-thumbprints`).

- **When to run it:** while binding a client, to compare the thumbprint that `clevis luks bind`
  asks the user to trust with the server's own value, and after a key rotation or a restore to
  see which signing keys are current.
- **What it changes:** nothing. It reads the key directory through a temporary read-only
  subcontainer.
- **Cost:** a few seconds. It does not interrupt the running key server.
- **Repeat safety:** safe to run any number of times.
- **Outputs:** one thumbprint (SHA-256) per signing key that Tang advertises. Rotated-out keys
  are not listed. If the service has never been started, there are no keys yet and the action
  says so.

## Tasks

None. The service is never held on a prompt and its ordinary controls are always available.

## Health Checks

One check, `primary`, shows whether Tang answers. It requests `/adv` on the local port and
expects an advertisement.

The check reports "starting" until Tang answers and has no separate failed state. A check that
stays on "starting" for more than a few seconds is a fault, not a slow start: Tang starts
almost instantly. The service log then names the cause. The usual one is the entrypoint
refusing to start because `/data` is not a mounted volume. While the check is not green,
bound clients cannot unlock automatically and fall back to their passphrase prompt.

## Backups and Restore

The `main` volume is copied wholesale, so a backup contains every key, including rotated-out
ones. Nothing is excluded.

A restored instance serves the same keys as before, and clients bound to them unlock again
without being bound anew. Restoring a backup taken before a key rotation brings back the old
key set: clients bound after that rotation have to be bound again.

## Limitations and Differences

1. Only x86_64 is built.
2. Tang comes from the Debian stable archive, so it can trail the newest upstream release.
3. `tangd` runs standalone (`tangd -l`) under the container entrypoint. There is no systemd
   socket activation and no per-connection process.
4. There is no action for key rotation or for deleting keys. Both are done with Tang's own
   tools inside the `tang-sub` subcontainer, for example
   `/usr/libexec/tangd-rotate-keys -d /data/keys`, followed by a restart of the service.
5. The interface is plain HTTP only. Putting TLS in front of it would lock out clients that
   unlock from an initramfs.

---

## Quick Reference for AI Consumers

```yaml
package_id: tang
image: custom Dockerfile (debian slim base)
architectures: [x86_64]
subcontainers: [tang-sub, tang-thumbprints]
volumes:
  main: /data
file_models: []
startos_managed_env_vars:
  - TANG_PORT
dependencies: none
interfaces:
  tang: { type: api, port: 7500 }
actions:
  - show-thumbprints
tasks: []
health_checks:
  - primary
```
