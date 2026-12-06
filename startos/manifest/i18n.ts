export const short = {
  en_US: 'Tang key server: unlocks your encrypted servers at boot',
}

export const long = {
  en_US: `Tang is a small key server for network-bound disk encryption. An encrypted Linux server (LUKS with Clevis) asks Tang for help while it boots and unlocks only if this server answers.

Tang never sees or stores the disk key, and what travels over the network is useless to an eavesdropper. That is why it speaks plain HTTP on purpose.

The keys in this package's volume are what your servers are bound to. They are included in the StartOS backup. If they are lost, every bound server has to be unlocked by hand with its passphrase and bound again.

Expose the port only to the servers that should be able to unlock (firewall rule on your router by source address).`,
}
