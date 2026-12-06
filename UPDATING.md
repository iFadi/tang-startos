# Updating the upstream version

Tang and jose come from the Debian 13 (trixie) archive; the base image
`debian:trixie-slim` is pinned by digest in `Dockerfile`.

## Determining the upstream version

- Debian's current `tang`: <https://packages.debian.org/trixie/tang> (or
  `docker run --rm debian:trixie-slim sh -c 'apt-get update -qq && apt-cache policy tang jose'`).
- New base image digest: `docker manifest inspect debian:trixie-slim` (use the digest of the
  manifest list).

## Applying the bump

1. Base image: replace the digest in the `FROM` line of `Dockerfile` and in `PROVENANCE.md`.
2. Tang version: `version` in `startos/versions/current.ts` is the upstream Tang version
   (`15.0.0`) plus the package revision after the colon. A new Tang release resets it to
   `<tang-version>:1`; a rebuild of the same Tang raises the revision. Record the Debian package
   versions in `PROVENANCE.md`.
3. Rebuild and run `bash tests/test-image.sh`.
