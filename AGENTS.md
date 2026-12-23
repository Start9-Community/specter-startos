# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Leave a node file's `host` unset while the dependency's bridge address is null** — don't write a placeholder; main's `.const()` fills it when the dependency appears.
- **Keep each backend's sync health check in `startos/dependencies.ts`** — don't relax a dependency to bare `running`.
- **Don't regenerate Bitcoin RPC credentials on every Select Node** — existing ones in `bitcoin_core.json` are reused deliberately.
- **Don't drop the `chown` oneshot** — the image runs as `specter` and the volume arrives root-owned.
