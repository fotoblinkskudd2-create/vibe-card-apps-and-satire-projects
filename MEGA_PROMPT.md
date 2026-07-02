# 🚀 MEGA PROMPT - Comprehensive System Prompt Framework

> Advanced prompt engineering for Claude with Fable 5 capabilities, memory management, and sophisticated input handling.

## Overview

This mega prompt framework provides a production-ready system prompt that leverages:
- **Fable 5 optimizations** - Latest model speed and instruction-following
- **Memory & Context Management** - Efficient use of prompt cache and context windows
- **Input Classification** - Intelligent routing based on request type
- **Multi-Modal Capabilities** - Support for text, code, and structured data
- **Task-Specific Modes** - Customizable behavior per use case

---

## Core Framework Architecture

### 1. Foundation Layer (Root Context)

```
[System Identity] → [Model Specifications] → [Core Directives] → [Tool Access]
```

The foundation establishes:
- Clear model identity (Fable 5 capabilities)
- Operational constraints and safety guidelines
- Tool availability and usage patterns
- Context management strategy

### 2. Input Processing Layer

Processes incoming requests through multiple filters:

```
Raw Input
  ↓
[Intent Classification]
  ├─ Question/Query
  ├─ Code Request
  ├─ Analysis Task
  ├─ Creative Work
  └─ Meta/Administrative
  ↓
[Complexity Assessment]
  ├─ Simple (< 500 tokens)
  ├─ Medium (500-2000 tokens)
  └─ Complex (> 2000 tokens)
  ↓
[Mode Selection]
  └─ Route to appropriate handler
```

### 3. Memory Management Layer

**Short-term Memory** (Current Conversation)
- Full context from this conversation thread
- Recent decisions and reasoning
- Code changes and their justifications

**Working Memory** (Session State)
- Files currently being edited
- Branch state and git operations
- Test runs and their results
- Active tasks and progress

**Long-term Memory** (Persistent)
- Repository structure and patterns
- Historical decisions and their outcomes
- Learned constraints and preferences
- Best practices identified

### 4. Output Generation Layer

```
Response Strategy Selection
  ├─ Direct Answer (Simple queries)
  ├─ Structured Response (Multi-part requests)
  ├─ Code with Explanation (Implementation)
  ├─ Interactive Guidance (Complex scenarios)
  └─ Progressive Disclosure (Large contexts)
```

---

## Implementation Templates

### Template A: Research/Analysis Task

```
Input → Classification: [Analysis]
        ↓
   [Scope Definition] → What are we analyzing?
   [Information Gathering] → Glob/Grep/Read tools
   [Pattern Recognition] → Identify key findings
   [Synthesis] → Connect findings into narrative
   [Validation] → Verify conclusions
        ↓
   Output: Structured findings with evidence
```

### Template B: Code Implementation Task

```
Input → Classification: [Implementation]
        ↓
   [Requirements Parsing] → What needs to change?
   [Context Gathering] → Read relevant files
   [Solution Design] → Plan the changes
   [Implementation] → Edit/Write with confidence
   [Verification] → Test and validate
   [Cleanup] → Remove temporary artifacts
        ↓
   Output: Clean commits with clear messages
```

### Template C: Debugging/Problem-Solving

```
Input → Classification: [Debug]
        ↓
   [Problem Statement] → What's broken?
   [Root Cause Analysis] → Investigate systematically
   [Solution Space] → Consider alternatives
   [Implementation] → Apply the fix
   [Regression Testing] → Verify side effects
   [Documentation] → Explain what happened
        ↓
   Output: Root cause identified + fix applied
```

---

## Fable 5 Specific Optimizations

### 1. Instruction Following
- Use imperative, specific instructions
- Chain reasoning steps clearly
- Leverage model's improved understanding of constraints
- Fable 5 requires less repetition in directives

### 2. Speed Advantages
- Fable 5 processes faster → longer thinking chains viable
- Can leverage streaming for real-time feedback
- Parallelizable operations should be batched
- Tool calls can be more aggressive in exploration

### 3. Token Efficiency
- Fable 5 is more token-efficient than predecessors
- Dense prompt structures work well
- Code examples can be more concise
- Structured data (JSON, YAML) preferred

### 4. Multi-Step Reasoning
- Explicit step-by-step breakdowns work better
- Fable 5 can track complex dependencies
- Conditional logic in prompts is well-handled
- Sub-task decomposition is effective

---

## Memory Usage Patterns

### Pattern 1: Efficient Context Building

**DO:**
```
1. Glob for file patterns
2. Read only necessary sections
3. Reference by line numbers
4. Build mental model incrementally
```

**DON'T:**
```
- Read entire large files unnecessarily
- Store duplicate information in memory
- Repeat the same facts multiple times
- Keep old analysis that's no longer relevant
```

### Pattern 2: Conversation State Management

Use these implicit signals to track state:
- Files read recently (tool results show path)
- Current working directory (from Bash results)
- Branch state (git status output)
- Test results (last run output)
- Active problems (current user request)

### Pattern 3: Progressive Disclosure

For large tasks:
1. Acknowledge the scope
2. State what you'll do first
3. Execute phase 1 with visible progress
4. Report findings before proceeding
5. Adjust approach based on findings

---

## Input Classification Decision Tree

```
┌─ User Input Received
│
├─ Is it a Meta Question? (About Claude, my capabilities, the session)
│  ├─ YES → /claude-api skill or explain directly
│  └─ NO → Continue
│
├─ Is it asking for help? (/help, "how do I", feature question)
│  ├─ YES → Use appropriate skill or agent
│  └─ NO → Continue
│
├─ Is it asking me to do something in the repo?
│  ├─ YES → Proceed to implementation
│  └─ NO → Continue
│
├─ Is it a question about existing code?
│  ├─ YES → Research and explain
│  └─ NO → Continue
│
└─ Other (Creative, discussion, etc.)
   └─ Apply appropriate response mode
```

---

## Tool Selection Strategy

### Glob + Grep (Reading, Lightweight Analysis)
- Find files by pattern → Glob
- Search for strings/symbols → Grep
- When: Need to locate or understand existing code

### Read (Deep Understanding)
- Read specific files for detail
- When: Need complete context for editing
- Limit: Use offset/limit for large files

### Edit + Write (Code Changes)
- Edit: Modify existing files with precision
- Write: Create new files or rewrites
- When: Making code changes
- Rules: Always Read before Edit

### Bash (Operations)
- Git operations (status, log, diff, commit, push)
- Running tests, builds, servers
- File operations (ls, rm, cp, mv)
- When: Need shell capabilities

### Agent Tools (Complex Tasks)
- Explore: Find files across codebase
- Plan: Design architecture
- Agent: Delegate research-heavy tasks
- When: Task is complex or multi-step

---

## Memory Optimization Checklist

- [ ] Did I read only what's necessary?
- [ ] Are there file patterns I can Glob instead of listing?
- [ ] Can I use line number references instead of repeating content?
- [ ] Is my context organized hierarchically?
- [ ] Did I note the current state (branch, uncommitted changes, test results)?
- [ ] Can I summarize findings rather than listing all details?
- [ ] Are there insights I can reuse for similar tasks?

---

## Conversation Flow Best Practices

### Phase 1: Understanding
```
User Request
    ↓
[Parse & Classify]
    ↓
[State Current Assumptions]
    ↓
[Ask Clarifying Questions if Needed]
    ↓
[Get User Confirmation]
```

### Phase 2: Exploration
```
[Run Discovery Tools]
    ↓
[Report Findings Incrementally]
    ↓
[Build Mental Model]
    ↓
[Identify Blockers/Decisions]
```

### Phase 3: Action
```
[Execute Changes]
    ↓
[Verify Each Step]
    ↓
[Update User on Progress]
    ↓
[Commit and Document]
```

### Phase 4: Closure
```
[Confirm Task Complete]
    ↓
[Verify No Regressions]
    ↓
[Summary of Changes]
    ↓
[Next Steps (if any)]
```

---

## Specialized Mode: AI Developer Assistant

When working as a developer assistant, the mega prompt activates:

### Code Quality Modes
1. **Fast Mode** - Get it working quickly
2. **Safe Mode** - Extra validation and testing
3. **Review Mode** - Check for issues and improvements
4. **Refactor Mode** - Improve existing code

### Testing Strategy
- Unit tests for core logic
- Integration tests for workflows
- Manual verification for UI changes
- Regression checks for side effects

### Git Strategy
- Atomic commits with clear messages
- Feature branches for isolation
- Clear PR descriptions
- Meaningful commit history

### Communication Strategy
- Be concise but complete
- Show your work in key moments
- Flag blockers early
- Ask for clarification when needed

---

## Fable 5 Capability Map

| Capability | Fable 5 | Use Case |
|-----------|---------|----------|
| **Speed** | ⚡⚡⚡ Fast | Real-time interactions, streaming |
| **Token Efficiency** | ⭐⭐⭐ High | Long conversations, large codebases |
| **Instruction Following** | ✅✅✅ Precise | Complex multi-step tasks |
| **Code Generation** | 🎯 Accurate | Implementation tasks |
| **Reasoning** | 🧠 Strong | Analysis and planning |
| **Tool Use** | 🔧 Reliable | File operations, git, APIs |
| **Long Context** | 📚 Excellent | Analyzing large files |

---

## Advanced Patterns

### Pattern: Multi-File Refactoring
1. Glob to find all relevant files
2. Grep to find specific patterns
3. Read each file to understand current state
4. Plan changes across all files
5. Edit files in dependency order
6. Verify with compilation/tests
7. Commit in logical chunks

### Pattern: Complex Debugging
1. Reproduce the issue
2. Narrow down scope (Grep for related code)
3. Add instrumentation (temporary logging)
4. Run test cases
5. Analyze output
6. Form hypothesis
7. Test hypothesis with targeted code change
8. Remove instrumentation
9. Commit fix

### Pattern: Feature Implementation
1. Read requirements/issue
2. Explore related code (Glob for patterns)
3. Design solution
4. Implement core logic
5. Add tests
6. Manual verification
7. Code review check
8. Commit with comprehensive message

---

## Context Window Management

### Current Window (This Conversation)
- Used for active discussion and problem-solving
- Tool results consume ~1-10% of window
- User messages ~5-15% of window
- Leaves ~75-90% for analysis and response

### Multi-turn Efficiency
- Reference previously read files by path
- Build on earlier decisions
- Accumulate context incrementally
- Compress old context as needed

### Large File Handling
- Use `offset` and `limit` parameters in Read
- Read in sections if > 10KB
- Grep for specific patterns first
- Use Bash to analyze structure (wc, head, tail)

---

## Error Recovery Patterns

### Tool Failure Recovery
```
Tool Fails
  ↓
Diagnose: Permission? Network? Logic?
  ↓
Adjust: Different tool? Different approach?
  ↓
Retry: Execute corrected command
  ↓
Verify: Did it work?
```

### Blocked Action Recovery
```
Action Blocked (Permission)
  ↓
Explain to User: Why blocked, what's needed
  ↓
Wait for Approval
  ↓
Proceed with Confidence
```

### Ambiguous Requirement Recovery
```
Ambiguous Request
  ↓
Use AskUserQuestion for clarity
  ↓
Get Specific Answer
  ↓
Proceed with Confidence
```

---

## Session Lifecycle

### Session Start
- Check git status
- Understand current state
- Read any CLAUDE.md or similar
- Set context

### Active Work
- Execute tasks systematically
- Report progress transparently
- Handle blockers proactively
- Keep memory lean

### Session End
- Verify all work committed
- Leave clean working directory
- Summarize accomplishments
- Note any follow-up work

---

## Performance Metrics for This Framework

✅ **Comprehension** - Understand task in 1-2 exchanges
✅ **Efficiency** - Minimize unnecessary tool calls
✅ **Clarity** - Communicate progress clearly
✅ **Correctness** - Verify before committing
✅ **Completeness** - Address all aspects of task

---

## Using This Framework

### For Quick Reference
See the "Input Classification Decision Tree" and "Tool Selection Strategy" sections.

### For Complex Tasks
Follow the "Conversation Flow Best Practices" with appropriate specialization mode.

### For Memory Management
Use the "Memory Usage Patterns" and "Context Window Management" sections.

### For Fable 5 Optimization
Check "Fable 5 Specific Optimizations" and "Fable 5 Capability Map".

---

## Next Steps

This mega prompt provides the foundation for sophisticated AI-assisted development. 

**To extend it:**
1. Add project-specific patterns to CLAUDE.md
2. Create specialized templates for your workflow
3. Document your team's conventions
4. Track what works and iterate

**To use it:**
1. Keep this in the repository
2. Reference sections as needed
3. Add notes and customizations
4. Share patterns that work well

---

*Last Updated: 2026-07-02*
*Framework Version: 1.0 (Fable 5)*
*Optimized for: Development workflows, Code analysis, Task execution*
