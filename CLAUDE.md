# Claude Project Configuration

> Configuration and conventions for working with Claude in this repository

## Quick Reference

**Branch:** `claude/mega-prompt-expansion-8dcxvq`
**Model:** Fable 5 (claude-fable-5)
**Optimization:** Speed + Token efficiency + Tool reliability

## Working Patterns

### Code Tasks
1. Always read the file before editing
2. Use line numbers to reference locations
3. Test changes locally before committing
4. One logical change per commit

### Git Operations
- Use `git status` before any risky operations
- Commit message format: `verb: describe what changed and why`
- Push to the designated branch only
- Don't rebase shared branches

### Tool Usage Priority
1. **Glob** - Find files by pattern
2. **Grep** - Search code for symbols/strings
3. **Read** - Understand file content
4. **Edit** - Modify with surgical precision
5. **Bash** - Git, tests, builds
6. **Agents** - Complex multi-step research

### Memory Management
- Reference files by path instead of repeating content
- Use Grep before Read to narrow scope
- Build context incrementally across turns
- Compress old information when window fills

## Fable 5 Specifics

**Strengths to Leverage:**
- Fast execution → interactive workflows
- Precise instruction following → clear task specs
- Token efficiency → longer conversations viable
- Strong reasoning → architectural decisions

**Tool Reliability:**
- File operations: Very reliable
- Git operations: Very reliable
- Code generation: High accuracy
- Complex multi-tool workflows: Plan atomically

## Decision Points

### Use Agent?
- **YES** if task spans 3+ research rounds
- **YES** if delegating complex analysis
- **NO** for simple file reads/grepping
- **NO** for isolated code changes

### Ask User Question?
- **YES** when request is ambiguous
- **YES** before destructive operations
- **YES** when multiple valid approaches exist
- **NO** when requirements are clear

### Create Branch?
- **YES** for feature work (already done)
- **YES** for large refactors
- **NO** for small fixes (can work on branch)
- **NO** for documentation updates

## Common Patterns

### Research Task
```
Input → Glob/Grep to find files → Read relevant sections
       → Analyze and synthesize → Report findings
```

### Code Task
```
Input → Glob to find scope → Read files → Design
      → Edit/Write → Test locally → Commit
```

### Debug Task
```
Issue → Reproduce → Narrow scope → Root cause → Fix
      → Verify no regression → Commit explanation
```

### Multi-File Refactor
```
Plan scope → Glob for all files → Read each → Design changes
→ Edit in dependency order → Verify → Commit atomically
```

## Preferences

**Code Style:** Follow existing conventions in repo
**Commits:** Atomic, well-described, no unnecessary work
**Communication:** Concise but complete, show work at key moments
**Testing:** Always verify before committing
**Git:** Clean history, meaningful messages, no force-pushes

## Context For This Session

- Fresh repository, building mega prompt framework
- Focus: Inputs, memory management, Fable 5 capabilities
- Goal: Comprehensive prompt engineering guide
- Approach: Documentation + examples + templates

## When Stuck

1. **Tool fails?** Try alternative tool or approach
2. **Permission denied?** Explain and ask user to approve
3. **Ambiguous request?** Use AskUserQuestion for clarity
4. **Need design input?** Use Plan agent or ask user
5. **Need code help?** Check /code-review or /simplify skills

## Resources

- **Fable 5 Docs:** `/claude-api` skill
- **Claude Code Help:** `/help` or claude-code-guide agent
- **Prompt Engineering:** This MEGA_PROMPT.md
- **Framework Docs:** See MEGA_PROMPT.md sections

---

**Last Updated:** 2026-07-02
**Session:** claude/mega-prompt-expansion-8dcxvq
