# Provenance

- Base image: `debian:trixie-slim@sha256:ab3b3c8c5159eebfca4376430132d53c4d425f869c765ecbe47177a030da575d`
  (Docker Hub official image, digest read with `docker manifest inspect` on 2026-12-03).
- `tang` 15-2 and `jose` 14-2 from the Debian 13 archive, installed with `apt-get` at build time.
- StartOS SDK `@start9labs/start-sdk` 4.1.0 from npm, locked in `package-lock.json`.
- No code from other sources. Build files follow the StartOS package template.
