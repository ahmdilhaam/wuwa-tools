@AGENTS.md

# Claude-specific notes

No Claude-specific configuration existed in this repo when this file was created (no prior `CLAUDE.md`, no `.claude/`). Shared instructions live in `AGENTS.md`; add Claude-only settings below and keep everything else in `AGENTS.md`.

- `@AGENTS.md` above is Claude Code's file-import syntax. Harnesses that read `AGENTS.md` directly can ignore this file.
- Skills in `.agents/skills/` follow the Agent Skills layout. If Claude Code does not discover them, copy or symlink into `.claude/skills/` (not done here; UNVERIFIED which discovery paths your Claude Code version scans).
