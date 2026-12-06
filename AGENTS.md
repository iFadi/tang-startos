# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- Releases are built and signed on the maintainer's machine with the key named in README.md
  § Signing key, then uploaded to a GitHub release with `SHA256SUMS`. The `build.yml` workflow
  only builds pull requests, without a key; do not add a signing secret to this repo.
