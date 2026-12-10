# AGENTS.md — AI Agent Configuration

This file configures **Codex** and **Antigravity** for the mailmonkey repository.
Claude Code reads `CLAUDE.md` directly. No other agent tools are in use.

## Single Source of Truth

All configuration, rules, and patterns are defined in `CLAUDE.md`. Read and follow that file completely at the start of every conversation, including questions and advice without code changes.

Canonical rules: `.claude/rules/`
Project config: `.claude/config/project.md`

## Quick Reference

Each agreement has one owner; this file only points to it.

- Commands (syntax checks, spec validation): `.claude/config/project.md` → Commands
- Tests: `.claude/rules/testing.md` decides when tests run; how: `.claude/config/mock-testing.md`
- Publishing the artifact: `.claude/rules/publishing.md` → `.claude/config/publishing.md`
- Skills and slash commands: `.claude/skills/index.md`
