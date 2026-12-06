# Tang key server (network-bound disk encryption) for StartOS.
# Base image pinned by digest; see PROVENANCE.md.
FROM debian:trixie-slim@sha256:ab3b3c8c5159eebfca4376430132d53c4d425f869c765ecbe47177a030da575d

# tang: tangd and tangd-keygen. jose: key thumbprints. curl: health check. util-linux: setpriv, mountpoint.
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends tang jose curl util-linux procps \
 && rm -rf /var/lib/apt/lists/* \
 && id _tang

COPY docker/entrypoint.sh docker/health-check.sh docker/tang-show-keys-dir /usr/local/bin/
RUN chmod 0755 /usr/local/bin/entrypoint.sh /usr/local/bin/health-check.sh /usr/local/bin/tang-show-keys-dir

ENV TANG_PORT=7500
EXPOSE 7500
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
