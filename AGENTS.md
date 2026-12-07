# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- This repository holds no signing secret, and none may be added: releases from here are
  built and signed on the maintainer's machine. The public half of that key is
  `signing-key.pem`, published at <https://github.com/iFadi/startos-signing-key>.
- `tagAndRelease.yml`, `release.yml` and `syncNext.yml` carry
  `if: github.repository_owner == 'Start9-Community'`. Do not remove the condition here: without
  it every merge would start a release run that fails for lack of the signing secret.
- Upstream Tang versions have no dot, so the release tag is `v15_4`, not `v15.0.0_4`. The tag
  filter in `release.yml` is `v*_*` for that reason.
- The image has its own test, which needs only Docker:
  `docker build -t tang-startos:test . && bash tests/test-image.sh`. Run it after any change to
  `Dockerfile` or `docker/`. `npm run check` type-checks the StartOS code.
- Never change the entrypoint so that it creates keys when `/data` is not a mounted volume:
  fresh keys on every start would silently break every bound client.
