# Codebase Forensics

> Understand any codebase in minutes, not weeks.

A Claude Code skill that helps developers quickly understand unfamiliar codebases through progressive analysis — from quick overview to deep dependency tracing.

## Features

- **Level 1: Project Overview** — Tech stack, entry point, project type (30s)
- **Level 2: Architecture Map** — Mermaid diagrams of component structure (2min)
- **Level 3: Data Flow Tracing** — How data moves through the system
- **Level 4: Dependency Chain** — "What files do I need to change for X?"
- **Level 5: Tech Debt Scan** — Complexity hotspots, TODO/FIXME, recommendations

## Installation

```bash
# Clone to your Claude Code skills directory
git clone https://github.com/Sdcss-dev/codebase-forensics.git ~/.claude/skills/codebase-forensics
```

## Usage

```
/forensics              — Full Level 1+2 analysis
/forensics [path]       — Analyze specific directory
/forensics deep [topic] — Level 3+ data flow analysis
/forensics impact [file] — Level 4 dependency chain
/forensics debt         — Level 5 tech debt scan
```

Or just ask naturally:

- "帮我理解这个项目"
- "这个代码库做什么的"
- "画一下架构图"
- "改登录逻辑需要动哪些文件"

## Supported Languages

JavaScript/TypeScript, Python, Rust, Go, Java, and any project with standard config files.

## License

MIT
