#!/bin/sh
# Exit 0 when the server answers with an advertisement.
curl -fsS -m 5 "http://127.0.0.1:${TANG_PORT:-7500}/adv" | grep -q '"payload"'
