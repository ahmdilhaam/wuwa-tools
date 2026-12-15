# WuWa Tools

Damage calculator and build library for Wuthering Waves, in Indonesian and English.

## Features

- **Damage calculator** — calculate a single hit or compare two builds side by side. Pick a resonator, skill, and hit to fill in the official motion value, choose from 159 enemies, and see how each factor (bonus, DEF, RES, crit) changes the result.
- **Resonators** — 61 characters (60 with build recommendations) (echoes, weapons, stats, teams, rotation), motion values per skill level, and sequences S1–S6.
- **Echo sets, weapons, mechanics** — sonata set bonuses, weapon stats and passives, general build rules, and substat roll ranges.

## Data

Game data (skills, weapons, sonata sets, enemies) comes from [encore.moe](https://encore.moe). Build recommendations are compiled from community guides such as Prydwen, Game8, and Wutheringlab.

Want to run it locally or update the data? See [DEVELOPMENT.md](DEVELOPMENT.md).

## Development

Requires [bun](https://bun.sh). `bun install`, then `bun run dev`, `bun run test`, `bun run check`, `bun run build`. No database, containers, or environment variables are needed. See [DEVELOPMENT.md](DEVELOPMENT.md).

## Documentation

- AI agents start at [AGENTS.md](AGENTS.md); the knowledge base index is [docs/AI_CONTEXT.md](docs/AI_CONTEXT.md).
- Planned work: [ROADMAP.md](ROADMAP.md).

## License

Source code is released under the [MIT License](LICENSE).

Fan project, not affiliated with Kuro Games. Wuthering Waves and all related names, game data, and assets are the property of Kuro Games; the MIT license covers this project's source code only.
