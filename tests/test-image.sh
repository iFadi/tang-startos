#!/bin/bash
# Tests the Tang container image without StartOS: it must serve an advertisement on TANG_PORT,
# keep its keys in the mounted volume across restarts, and refuse to start without a volume.
#   bash tests/test-image.sh [image]      (default image: tang-startos:test)
set -u
IMAGE="${1:-tang-startos:test}"
PORT=7500
NAME="tang-test-$$"
VOL="$(mktemp -d)"
fail=0
ok()   { echo "ok   $1"; }
bad()  { echo "FAIL $1"; fail=1; }
cleanup() { docker rm -f "$NAME" >/dev/null 2>&1; docker run --rm -v "$VOL":/v --entrypoint sh "$IMAGE" -c 'rm -rf /v/*' >/dev/null 2>&1; rmdir "$VOL" 2>/dev/null; }
trap cleanup EXIT

start() { docker run -d --name "$NAME" -v "$VOL":/data -p 127.0.0.1:0:$PORT "$IMAGE" >/dev/null || return 1
          HOSTPORT="$(docker port "$NAME" $PORT/tcp | head -1 | sed 's/.*://')"
          for _ in $(seq 1 20); do curl -fsS -m 2 "http://127.0.0.1:$HOSTPORT/adv" -o "$VOL.adv" 2>/dev/null && return 0; sleep 0.5; done; return 1; }
# Thumbprints of all keys in the advertisement payload, sorted: the server's identity.
thumbs() { python3 -c '
import base64, hashlib, json, sys
adv = json.load(open(sys.argv[1]))
pad = lambda s: s + "=" * (-len(s) % 4)
keys = json.loads(base64.urlsafe_b64decode(pad(adv["payload"])))["keys"]
out = []
for k in keys:
    canon = json.dumps({n: k[n] for n in sorted(("crv", "kty", "x", "y"))}, separators=(",", ":"))
    out.append(base64.urlsafe_b64encode(hashlib.sha256(canon.encode()).digest()).decode().rstrip("="))
print(" ".join(sorted(out)))' "$1"; }

start && ok "serves /adv on port $PORT" || { bad "serves /adv on port $PORT"; docker logs "$NAME" 2>&1 | tail -5; exit 1; }
python3 -c 'import json,sys; a=json.load(open(sys.argv[1])); assert "payload" in a and ("signature" in a or "signatures" in a)' "$VOL.adv" && ok "advertisement has payload and signature" || bad "advertisement shape"
first="$(thumbs "$VOL.adv")"
[ "$(echo "$first" | wc -w)" -eq 2 ] && ok "two keys advertised (signing + exchange)" || bad "expected 2 keys, got: $first"

uid="$(docker exec "$NAME" sh -c 'ps -o user= -C tangd | head -1' 2>/dev/null | tr -d ' ')"
[ -n "$uid" ] && [ "$uid" != "root" ] && ok "tangd does not run as root ($uid)" || bad "tangd runs as '${uid:-unknown}'"
mode="$(docker exec "$NAME" sh -c 'stat -c %a /data/keys/*.jwk | sort -u | tr "\n" " "')"
[ "$mode" = "440 " ] || [ "$mode" = "400 " ] && ok "key files are not world-readable ($mode)" || bad "key file modes: $mode"

shown="$(docker exec "$NAME" tang-show-keys-dir /data/keys 2>/dev/null | tr -d ' \n')"
verify="$(python3 -c '
import base64, hashlib, json, sys
adv = json.load(open(sys.argv[1])); pad = lambda s: s + "=" * (-len(s) % 4)
for k in json.loads(base64.urlsafe_b64decode(pad(adv["payload"])))["keys"]:
    if "verify" in k.get("key_ops", []):
        canon = json.dumps({n: k[n] for n in sorted(("crv", "kty", "x", "y"))}, separators=(",", ":"))
        print(base64.urlsafe_b64encode(hashlib.sha256(canon.encode()).digest()).decode().rstrip("="))' "$VOL.adv")"
[ -n "$shown" ] && [ "$shown" = "$verify" ] && ok "tang-show-keys-dir prints the signing key thumbprint" || bad "tang-show-keys-dir printed '$shown', expected '$verify'"

docker rm -f "$NAME" >/dev/null
start && second="$(thumbs "$VOL.adv")" || second=""
[ -n "$first" ] && [ "$first" = "$second" ] && ok "keys persist across a restart" || bad "keys changed across restart"

docker rm -f "$NAME" >/dev/null
out="$(docker run --rm --name "$NAME" "$IMAGE" 2>&1)"; rc=$?
[ $rc -ne 0 ] && echo "$out" | grep -q "not a mounted volume" && ok "refuses to start without a volume" || bad "started without a volume (rc=$rc)"

rm -f "$VOL.adv"
[ $fail -eq 0 ] && echo "all passed" || { echo "FAILED"; exit 1; }
