# Tang Key Server

## Documentation

- [Tang README](https://github.com/latchset/tang/blob/master/README.md) — what Tang is and how its key exchange works
- [tang manual page](https://github.com/latchset/tang/blob/master/doc/tang.8.adoc) — key management and key rotation
- [Clevis README](https://github.com/latchset/clevis/blob/master/README.md) — the client side: binding a disk and unlocking at boot

## What you get on StartOS

A Tang key server with one interface, **Key Server**. An encrypted Linux server that you bind
to it unlocks itself at boot, but only while it can reach this address. The keys your servers
are bound to are created on the first start and are part of the StartOS backup of this
service.

## Getting set up

1. Start the service.
2. Open the **Key Server** interface to see its address and port.
3. If the server that should unlock is outside your network, forward a port on your router to
   that address and allow only that server's public address. Never open the port to everyone:
   anyone who can reach it and has a copy of a bound disk can unlock that disk.
4. On the encrypted server, bind the disk:

   ```sh
   clevis luks bind -d /dev/<luks-device> tang '{"url":"http://<address>:<port>"}'
   ```

5. Clevis shows a key thumbprint and asks whether to trust it. Run the action
   **Show Key Thumbprints** here and accept only if the two values match.

## Using Tang Key Server

### Show Key Thumbprints

Shows the thumbprint of each signing key. Use it whenever you bind a server, so you compare
against this server and do not trust a value that only arrived over the network.

### If the keys are lost

Without a backup of this service, every bound server has to be unlocked by hand with its
passphrase and bound again. Keep the StartOS backup of this service current.

### If a bound disk may have been copied

Stop the copy from unlocking itself by removing the router rule that lets it reach the key
server. Then unlock your real server with its passphrase and bind it again to new keys; the
Tang manual page linked above describes key rotation.
