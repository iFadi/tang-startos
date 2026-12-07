# Tang Key Server for StartOS

[Tang](https://github.com/latchset/tang) packaged for StartOS. Tang lets an encrypted Linux
server (LUKS with [Clevis](https://github.com/latchset/clevis)) unlock itself at boot, but only
while it can reach this key server. Steal the disk, or the whole machine, and it stays locked.

## Download and install

The easiest way is my registry: on your StartOS server open **System → Registries → Add
registry** and enter `https://start9.asbih.com`. Tang then appears in the Marketplace, and so do
later versions. The registry offers my signing key for trust (see below).

To install by hand instead:

Download the `.s9pk` from the [latest release](https://github.com/iFadi/tang-startos/releases/latest)
and check it against `SHA256SUMS` there. Then sideload it in the StartOS web interface or run
`start-cli package install --sideload tang_x86_64.s9pk`. It needs StartOS 0.4.1 or later
(built and tested on 0.4.2) on x86_64.

### Signing key

Packages from this repo are signed with my StartOS package key, Ed25519, fingerprint
`SHA256:YuMTiezqh6RusKEu0NorSWgUjBbDbOlHuWBnhmcsaN8`. The public key is in
[`signing-key.pem`](signing-key.pem) and published at
[iFadi/startos-signing-key](https://github.com/iFadi/startos-signing-key), which also says how
to check and trust it. To trust it on StartOS: **System → Trusted Keys → Add key**, for
service packages only, never for StartOS updates.

## How it works

- Package id `tang`, one container: Debian 13 slim with Debian's `tang` 15 and `jose`, running as
  the service user `_tang`.
- Listens on TCP **7500** inside the container (`TANG_PORT`). StartOS publishes it as a plain
  TCP port on the server's LAN address; the port it actually assigned is shown under
  **Interfaces**. No TLS on purpose: the Tang exchange is safe over plain HTTP, and clients in
  an initramfs do not have the StartOS root CA.
- Keys: `keys/*.jwk` on the `main` volume (`/data/keys`), mode 0400, created on first start and
  included in the StartOS backup. The container refuses to start without the volume, because
  fresh keys on every start would silently break every bound client.
- Action **Show Key Thumbprints**: compare with what `clevis luks bind` asks you to trust.
- Health check: the daemon is ready when Tang answers `/adv` with its advertisement.

## Bind a server

On the encrypted Linux server:

```sh
clevis luks bind -d /dev/<luks-device> tang '{"url":"http://<startos-address>:<port>"}'
```

Compare the thumbprint it shows with **Actions → Show Key Thumbprints** before you accept. For
unlock at boot the initramfs also needs Clevis (on Debian: `clevis-initramfs`, then
`update-initramfs -u`).

## Operating notes

- If the server that unlocks is outside your network, forward the port on your router and
  allow only that server's public address. Never open it to everyone.
- **Suspected copy of a client's disk:** delete `keys/` in the volume and restart (new keys), or
  remove the router rule. Automatic unlock stops for every client; unlock by passphrase and bind
  again.
- **Planned key rotation:** `tangd-rotate-keys -d /data/keys` in the container keeps the old keys
  (hidden) so bound clients still unlock; re-bind them, then delete the hidden keys.
- **Lost keys** (no backup): every bound server has to be unlocked by hand with its passphrase
  and bound again. Keep the StartOS backup.

## Build and test

Inside a StartOS packaging workspace (`start-cli s9pk init-workspace`):

```sh
npm ci
npm run check                                  # type-check the StartOS wrapper
docker build -t tang-startos:test . && bash tests/test-image.sh
make                                           # tang_x86_64.s9pk
```

`tests/test-image.sh` checks the image without StartOS: it serves `/adv`, advertises two keys,
runs as `_tang`, keeps key files private, keeps the same keys across a restart and refuses to
start without a volume.

## License

Tang is licensed under the GNU General Public License v3.0 or later; see [`LICENSE`](LICENSE).
Where the parts of this package come from is listed in [`PROVENANCE.md`](PROVENANCE.md).
