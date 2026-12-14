<div align="center">

# Inference Gateway Schemas

Source of truth for the shared schemas that power the Inference Gateway
ecosystem - the OpenAPI HTTP API spec, the A2A (Agent-to-Agent) protocol, and
the Model Context Protocol (MCP).

[![Build Status](https://img.shields.io/github/actions/workflow/status/inference-gateway/schemas/ci.yml?style=flat-square&logo=github&label=CI)](https://github.com/inference-gateway/schemas/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/inference-gateway/schemas?style=flat-square&logo=github)](https://github.com/inference-gateway/schemas/releases)

</div>

## Table of Contents

- [Overview](#overview)
- [Schemas](#schemas)
- [Layout](#layout)
- [Using the schemas](#using-the-schemas)
- [Consumers](#consumers)
- [Development](#development)
- [Releases](#releases)
- [Contributing](#contributing)
- [License](#license)

## Overview

This repository holds the three shared schemas that the rest of the
Inference Gateway ecosystem consumes. Downstream projects regenerate from these
files, so a change here ripples into the gateway, the SDKs, the ADKs, the docs,
the CLI, and the operator.

Two kinds of files live here:

- **Sources of truth** are hand-edited here (`openapi.yaml`,
  `a2a/a2a-jsonrpc.proto`, and the extension specs under `a2a/extensions/`).
- **Generated / mirrored** files are produced by the tasks below and should
  never be hand-edited - change the generator input (or upstream) and
  regenerate.

## Schemas

| Schema  | File(s)                                  | Editing                                                                                     |
| ------- | ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| OpenAPI | `openapi.yaml`                           | **Hand-edited - source of truth** for the gateway's HTTP API.                                |
| A2A     | `a2a/a2a.proto` + `a2a/a2a-jsonrpc.proto` → `a2a/a2a-schema.{json,yaml}` | `a2a.proto` is **mirrored** from [`a2aproject/A2A`](https://github.com/a2aproject/A2A) at a pinned tag - `a2a-jsonrpc.proto` is **hand-written** (JSON-RPC binding types the official proto does not model) - the JSON/YAML are **generated** from both via `task a2a-schema-download`. |
| MCP     | `mcp/mcp-schema.{json,yaml}`             | **Mirrored** from [`modelcontextprotocol/modelcontextprotocol`](https://github.com/modelcontextprotocol/modelcontextprotocol) via `task mcp-schema-download`. |

## Layout

```text
.
├── openapi.yaml          # Inference Gateway HTTP API spec - source of truth
├── a2a/
│   ├── a2a.proto         # mirrored from upstream a2aproject/A2A
│   ├── a2a-jsonrpc.proto # hand-written JSON-RPC binding types
│   ├── a2a-schema.json   # generated from both protos
│   ├── a2a-schema.yaml   # generated from both protos
│   └── extensions/       # hand-written specs of our A2A extensions, one dir per URI
├── mcp/
│   ├── mcp-schema.json   # mirrored from upstream MCP
│   └── mcp-schema.yaml   # mirrored from upstream MCP
└── scripts/              # A2A generation pipeline + openapi checks (Bun)
```

## Using the schemas

Each release is a git tag. Pin a schema by fetching it at that tag:

```sh
curl -fsSLO https://raw.githubusercontent.com/inference-gateway/schemas/refs/tags/v1.18.0/openapi.yaml
```

The same `refs/tags/vX.Y.Z` value is what a downstream repo's `SCHEMAS_REF` and
the Sync Downstream `ref` input take.

## Consumers

These schemas are consumed across the [`inference-gateway`](https://github.com/inference-gateway):

- [`inference-gateway`](https://github.com/inference-gateway/inference-gateway) - vendors `openapi.yaml` for Go code generation, and `mcp/mcp-schema.{json,yaml}` (its `mcp:schema:download` task, part of `oas-sync`) to generate its `internal/mcp` types.
- [`sdk`](https://github.com/inference-gateway/sdk), [`python-sdk`](https://github.com/inference-gateway/python-sdk), [`rust-sdk`](https://github.com/inference-gateway/rust-sdk), [`typescript-sdk`](https://github.com/inference-gateway/typescript-sdk) - client SDKs generated from these schemas.
- [`adk`](https://github.com/inference-gateway/adk), [`rust-adk`](https://github.com/inference-gateway/rust-adk), [`typescript-adk`](https://github.com/inference-gateway/typescript-adk) - agent development kits that generate their A2A types from `a2a/a2a-schema.{json,yaml}`. The Go `adk` also downloads `openapi.yaml` (as `providers-schema.yaml`) and regenerates its provider artifacts from it.
- [`infer-action`](https://github.com/inference-gateway/infer-action) - generates its provider inputs, env wiring and README rows from the `openapi.yaml` `Provider` enum (`scripts/gen-providers.mjs`).
- [`docs`](https://github.com/inference-gateway/docs) - API reference and guides.
- [`operator`](https://github.com/inference-gateway/operator) and [`cli`](https://github.com/inference-gateway/cli) - consume the shared types.

The `Sync Downstream` workflow (`.github/workflows/sync-downstream.yml`) fans the
schemas-to-types sync out to the SDKs, the ADKs and the gateway:

```sh
gh workflow run sync-downstream.yml -f ref=refs/tags/vX.Y.Z -f repository=sdk -f dry_run=true
```

- `ref` - the schemas ref to sync. Empty resolves the latest release.
- `repository` - dispatch a single downstream repo. Omit it to dispatch all of
  `sdk`, `python-sdk`, `rust-sdk`, `typescript-sdk`, `inference-gateway`, `adk`,
  `rust-adk` and `typescript-adk` - any other value is rejected.
- `dry_run` - preview the regeneration diff without opening PRs.

## Development

The repository uses [Bun](https://bun.sh) as the runtime and package manager,
and all tasks run through [Task](https://taskfile.dev). You can use
[flox](https://flox.dev) for a consistent toolchain (configured in
`.flox/env/manifest.toml`).

```bash
# Install dependencies
bun install

# List every available task
task --list
```

Common tasks:

| Task                       | What it does                                                       |
| -------------------------- | ----------------------------------------------------------------- |
| `task openapi:lint`        | Spectral lint of `openapi.yaml` (runs in CI).                     |
| `task openapi:format`      | Format `openapi.yaml` with Prettier.                              |
| `task lint`                | Markdownlint over the Markdown files (runs in CI).               |
| `task format`              | Format the YAML schemas with Prettier.                           |
| `task a2a-schema-download` | Sync `a2a/a2a.proto` from upstream and regenerate the A2A schema from both protos (needs Go + buf). |
| `task mcp-schema-download` | Sync the MCP schema from upstream.                               |
| `task release:dry`         | Preview the next semantic-release version locally (needs `GITHUB_TOKEN`). |

Override the upstream pins of the two sync tasks:

```sh
task a2a-schema-download A2A_REF=refs/tags/vX.Y.Z
task mcp-schema-download MCP_REF=<commit sha>
```

To have CI run the sync and open the `chore(scope): sync ...` PR for you, dispatch
the workflow instead (`a2a_ref` takes `refs/tags/<name>`, `refs/heads/<name>` or a
40-char SHA, empty uses the `Taskfile.yml` pin):

```sh
gh workflow run a2a-schema-sync.yml -f a2a_ref=refs/tags/vX.Y.Z
gh workflow run mcp-schema-sync.yml
```

> See [`AGENTS.md`](AGENTS.md) for the full set of
> commands, the A2A generation pipeline, and contributor conventions.

## Releases

Releases are automated with [semantic-release](https://semantic-release.gitbook.io/)
and triggered manually via the **Release** GitHub Actions workflow
(`workflow_dispatch`). The version is derived from the
[Conventional Commits](https://www.conventionalcommits.org) since the last
release, and each release updates [`CHANGELOG.md`](CHANGELOG.md), creates a git
tag, and publishes a GitHub Release. Nothing is published to a package registry.

`task release:dry` previews the next version locally. Even as a dry run it
verifies push access (`git push --dry-run`) and the GitHub plugin's
credentials, so export a token first, otherwise it fails with `ENOGHTOKEN`:

```sh
export GITHUB_TOKEN=$(gh auth token)
task release:dry
```

## Contributing

- Use [Conventional Commits](https://www.conventionalcommits.org) - semantic-release
  derives versions from the commit history.
- Edit `openapi.yaml` directly - it is the source of truth.
- Never hand-edit generated or mirrored files (`a2a/a2a.proto`,
  `a2a/a2a-schema.*`, `mcp/mcp-schema.*`) - change the source and rerun the
  task. `task a2a-schema-download` re-downloads `a2a/a2a.proto` from upstream
  and overwrites local edits, so change it upstream in
  [`a2aproject/A2A`](https://github.com/a2aproject/A2A) and bump `A2A_REF` in
  `Taskfile.yml`. JSON-RPC binding types go in `a2a/a2a-jsonrpc.proto`.

## License

Licensed under the [Apache License 2.0](LICENSE).
