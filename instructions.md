# Tang Key Server

Tang lets an encrypted Linux server (LUKS with Clevis) unlock itself at boot, but only while
it can reach this key server.

1. Start the service. On the first start it creates its keys.
2. Open **Interfaces** to see the LAN address and port of the key server.
3. On your router, forward a port to that address and allow only the public address of the
   server that should unlock. Never open it to everyone.
4. On the encrypted server: `clevis luks bind -d <device> tang '{"url":"http://<address>:<port>"}'`.
   Compare the thumbprint it shows with **Actions → Show Key Thumbprints** before you accept.

The keys are part of the StartOS backup. If they are lost, unlock each server by hand with
its passphrase and bind it again. Deleting the keys on purpose is how you cut off automatic
unlock for a disk image that may have been copied.
