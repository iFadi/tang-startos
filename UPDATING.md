# Updating the upstream version

Tang is not pulled as an upstream image. The package builds its own image from a
digest-pinned Debian base and installs Debian's `tang` and `jose` packages from a dated
snapshot of the Debian archive. Three pins in `Dockerfile` move together: the base image
digest, `DEBIAN_SNAPSHOT`, and `TANG_VERSION` / `JOSE_VERSION`.

Upstream Tang versions are a single number (`v15`, `v16`). The package version keeps that
number as it is, followed by the package revision: Tang 15 is `15:<revision>`. The Debian
revision after the hyphen (`15-2`) is not part of the package version.

## Determining the upstream version

- Tang as packaged in Debian stable, which is what this package ships:
  <https://packages.debian.org/trixie/tang>, or
  `docker run --rm debian:trixie-slim sh -c 'apt-get update -qq && apt-cache policy tang jose'`.
- Upstream's own latest release, for reference: `gh release view -R latchset/tang --json tagName -q .tagName`.
  The package follows Debian stable, not this number.
- Current pins: `ARG TANG_VERSION` and `ARG JOSE_VERSION` in `Dockerfile`.
- New base image digest: `docker manifest inspect debian:trixie-slim` (digest of the manifest
  list). Current pin: the `FROM` line of `Dockerfile`.

## Applying the bump

1. Replace the digest in the `FROM` line of `Dockerfile`.
2. Set `ARG DEBIAN_SNAPSHOT` to a current timestamp from <https://snapshot.debian.org>
   (format `YYYYMMDDTHHMMSSZ`).
3. Set `ARG TANG_VERSION` and `ARG JOSE_VERSION` to the versions that snapshot offers. The
   build fails if they do not match.
4. If the Tang number changed, the upstream part of `version` in
   `startos/versions/current.ts` changes with it.
