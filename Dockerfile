# Tang key server (network-bound disk encryption) for StartOS.
# Base image pinned by digest.
FROM debian:trixie-slim@sha256:ab3b3c8c5159eebfca4376430132d53c4d425f869c765ecbe47177a030da575d

# Every package comes from a dated snapshot of the Debian archive, so a rebuild installs the
# same bytes. Plain HTTP is enough here: apt verifies the archive signatures, and the slim
# image carries no CA certificates. Only the "Valid-Until" date of the frozen snapshot is not
# enforced. Snapshot, tang and jose move together (see UPDATING.md).
ARG DEBIAN_SNAPSHOT=20261206T000000Z
ARG TANG_VERSION=15-2
ARG JOSE_VERSION=14-2

# tang: tangd and tangd-keygen. jose: key thumbprints. curl: health check. util-linux: setpriv, mountpoint.
RUN sed -i \
      -e "s|^URIs: http://deb.debian.org/debian-security$|URIs: http://snapshot.debian.org/archive/debian-security/${DEBIAN_SNAPSHOT}|" \
      -e "s|^URIs: http://deb.debian.org/debian$|URIs: http://snapshot.debian.org/archive/debian/${DEBIAN_SNAPSHOT}|" \
      /etc/apt/sources.list.d/debian.sources \
 && grep -c "snapshot.debian.org/archive/debian.*/${DEBIAN_SNAPSHOT}" /etc/apt/sources.list.d/debian.sources | grep -qx 2 \
 && apt-get -o Acquire::Check-Valid-Until=false -o Acquire::Retries=5 update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      "tang=${TANG_VERSION}" "jose=${JOSE_VERSION}" curl util-linux procps \
 && rm -rf /var/lib/apt/lists/* \
 && id _tang

COPY docker/entrypoint.sh docker/health-check.sh docker/tang-show-keys-dir /usr/local/bin/
RUN chmod 0755 /usr/local/bin/entrypoint.sh /usr/local/bin/health-check.sh /usr/local/bin/tang-show-keys-dir

ENV TANG_PORT=7500
EXPOSE 7500
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
