export const short = {
  en_US:
    'Unlocks your encrypted Linux servers at boot, only while they can reach it',
  es_ES:
    'Desbloquea tus servidores Linux cifrados al arrancar, solo si lo alcanzan',
  de_DE:
    'Entsperrt verschlüsselte Linux-Server beim Booten, solange sie ihn erreichen',
  pl_PL:
    'Odblokowuje zaszyfrowane serwery Linux przy starcie, gdy mają z nim łączność',
  fr_FR:
    "Déverrouille vos serveurs Linux chiffrés au démarrage, s'ils peuvent le joindre",
}

export const long = {
  en_US: `Tang is a small key server for network-bound disk encryption. An encrypted Linux server (LUKS with Clevis) asks Tang for help while it boots and unlocks only if this server answers.

Tang never sees or stores the disk key, and what travels over the network is useless to an eavesdropper. That is why it speaks plain HTTP on purpose.

The keys in this package's volume are what your servers are bound to. They are included in the StartOS backup. If they are lost, every bound server has to be unlocked by hand with its passphrase and bound again.

Expose the port only to the servers that should be able to unlock (firewall rule on your router by source address).`,
  es_ES: `Tang es un pequeño servidor de claves para el cifrado de disco vinculado a la red. Un servidor Linux cifrado (LUKS con Clevis) pide ayuda a Tang mientras arranca y solo se desbloquea si este servidor responde.

Tang nunca ve ni guarda la clave del disco, y lo que viaja por la red no le sirve a quien lo intercepte. Por eso usa HTTP sin cifrar a propósito.

Las claves del volumen de este paquete son aquello a lo que están vinculados tus servidores. Se incluyen en la copia de seguridad de StartOS. Si se pierden, hay que desbloquear a mano cada servidor vinculado con su frase de contraseña y vincularlo de nuevo.

Expón el puerto solo a los servidores que deban poder desbloquearse (regla de cortafuegos en tu router por dirección de origen).`,
  de_DE: `Tang ist ein kleiner Schlüsselserver für netzwerkgebundene Festplattenverschlüsselung. Ein verschlüsselter Linux-Server (LUKS mit Clevis) bittet Tang beim Booten um Hilfe und entsperrt sich nur, wenn dieser Server antwortet.

Tang sieht und speichert den Festplattenschlüssel nie, und was über das Netzwerk geht, nützt einem Mithörer nichts. Deshalb spricht Tang absichtlich unverschlüsseltes HTTP.

An die Schlüssel im Volume dieses Pakets sind deine Server gebunden. Sie sind im StartOS-Backup enthalten. Gehen sie verloren, muss jeder gebundene Server von Hand mit seiner Passphrase entsperrt und neu gebunden werden.

Gib den Port nur für die Server frei, die sich entsperren dürfen (Firewall-Regel auf deinem Router nach Quelladresse).`,
  pl_PL: `Tang to mały serwer kluczy do szyfrowania dysków powiązanego z siecią. Zaszyfrowany serwer Linux (LUKS z Clevis) prosi Tang o pomoc podczas rozruchu i odblokowuje się tylko wtedy, gdy ten serwer odpowie.

Tang nigdy nie widzi ani nie przechowuje klucza dysku, a to, co przechodzi przez sieć, jest bezużyteczne dla podsłuchującego. Dlatego celowo używa nieszyfrowanego HTTP.

Klucze w wolumenie tego pakietu to te, z którymi powiązane są Twoje serwery. Są częścią kopii zapasowej StartOS. Jeśli zostaną utracone, każdy powiązany serwer trzeba odblokować ręcznie hasłem i powiązać ponownie.

Udostępnij port tylko serwerom, które mają się odblokowywać (reguła zapory na routerze według adresu źródłowego).`,
  fr_FR: `Tang est un petit serveur de clés pour le chiffrement de disque lié au réseau. Un serveur Linux chiffré (LUKS avec Clevis) demande l'aide de Tang pendant son démarrage et ne se déverrouille que si ce serveur répond.

Tang ne voit ni ne stocke jamais la clé du disque, et ce qui circule sur le réseau est inutile à quiconque écoute. C'est pourquoi il parle volontairement en HTTP non chiffré.

Les clés du volume de ce paquet sont celles auxquelles vos serveurs sont liés. Elles font partie de la sauvegarde StartOS. Si elles sont perdues, chaque serveur lié doit être déverrouillé à la main avec sa phrase de passe, puis lié de nouveau.

N'exposez le port qu'aux serveurs qui doivent pouvoir se déverrouiller (règle de pare-feu sur votre routeur par adresse source).`,
}
