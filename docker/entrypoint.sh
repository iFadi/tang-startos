#!/bin/sh
# Starts the Tang key server. Keys live in /data/keys on the package volume and are created
# on the first start only. Tang never stores or sees a client's disk key; these keys are what
# clients are bound to, so losing or regenerating them breaks automatic unlock for every client.
set -eu
PORT="${TANG_PORT:-7500}"
DATA=/data
KEYS="$DATA/keys"

# Without the volume, keys would be regenerated on every start and silently break all clients.
mountpoint -q "$DATA" || { echo "tang: $DATA is not a mounted volume, refusing to start" >&2; exit 1; }

# The service user must be able to reach its key directory, and nothing else in the volume.
chmod 0711 "$DATA"
mkdir -p "$KEYS"
chown _tang:_tang "$KEYS"
chmod 0700 "$KEYS"
if ! ls "$KEYS"/*.jwk >/dev/null 2>&1; then
  echo "tang: no keys found, generating a new signing and exchange key"
  setpriv --reuid _tang --regid _tang --clear-groups /usr/libexec/tangd-keygen "$KEYS"
fi
chown _tang:_tang "$KEYS"/*.jwk
chmod 0400 "$KEYS"/*.jwk

echo "tang: listening on port $PORT, key thumbprints:"
setpriv --reuid _tang --regid _tang --clear-groups tang-show-keys-dir "$KEYS" || true
exec setpriv --reuid _tang --regid _tang --clear-groups /usr/libexec/tangd -l -p "$PORT" "$KEYS"
