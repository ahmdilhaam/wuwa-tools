# Open Questions

| #   | Question                                                                                                                                                         | Label              |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| 1   | Is the site deployed on Vercel? Production domain (needed for ROADMAP 8 absolute hreflang/sitemap)?                                                              | NEEDS_CONFIRMATION |
| 2   | RESOLVED 2026-12-15: icons are self-hosted, and ~2.9 MB of committed icon binaries is accepted by the maintainer (no Git LFS)                                    | RESOLVED           |
| 3   | Are `bonuses`/`verified` in `data/echo-sets.ts` still wanted? (`echoSetGroups` already removed)                                                                  | NEEDS_CONFIRMATION |
| 4   | Is `i18n/skills/batches.json` safe to delete?                                                                                                                    | UNVERIFIED         |
| 5   | Preferred code-comment language going forward (English since 861b31b)? Update `DEVELOPMENT.md` line?                                                             | NEEDS_CONFIRMATION |
| 6   | Should `.agents/skills` be symlinked/copied into harness-specific dirs (`.claude/skills`, others)? Which harnesses are in use besides Claude Code/Orca/OpenCode? | NEEDS_CONFIRMATION |
| 7   | Should Kiri be explicitly mentioned/handled in any project tooling? (Project needs no containers.)                                                               | NEEDS_CONFIRMATION |
| 8   | Game-mechanic rules 1, 5, 6 in `docs/BUSINESS_LOGIC.md` are from author notes and not enforceable in code; any need for UI warnings?                             | NEEDS_CONFIRMATION |
| 9   | Echo scorer weights/grade thresholds are product choices; any source for the values?                                                                             | UNVERIFIED         |
| 10  | Should the generated `*.source.json` translation files stay committed? (They are, per ADR-005.)                                                                  | NEEDS_CONFIRMATION |
