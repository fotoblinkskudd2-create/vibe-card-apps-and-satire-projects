# Mega Prompt: Practical Examples

> Real-world patterns for using the mega prompt framework with Fable 5

## Table of Contents
1. [Input Handling Patterns](#input-handling-patterns)
2. [Memory Management Examples](#memory-management-examples)
3. [Fable 5 Optimization Examples](#fable-5-optimization-examples)
4. [Tool Usage Patterns](#tool-usage-patterns)
5. [Response Templates](#response-templates)

---

## Input Handling Patterns

### Example 1: Ambiguous Request

**User Input:**
```
"Fix the thing that's broken"
```

**Better First Response:**
```
I need more context to help effectively. Can you tell me:
1. What specifically is broken? (error message, unexpected behavior, etc.)
2. Where did it break? (which file, which function, which feature)
3. When did it start? (recent change, always been there, etc.)
4. What's the impact? (blocking, annoying, cosmetic, etc.)

Once I understand the scope, I can investigate and fix it efficiently.
```

### Example 2: Complex Multi-Part Request

**User Input:**
```
"Refactor the auth system to use JWT, add memory caching, 
and make sure it works with Fable 5 API calls"
```

**Input Classification:**
```
Type: Multi-part implementation task
Complexity: High (3 independent systems to coordinate)
Estimated Duration: 30-45 minutes
Dependencies: Auth system design, JWT spec, API integration

Approach:
1. Understand current auth system (Glob + Read)
2. Plan JWT integration (Design phase)
3. Implement JWT changes (Edit phase)
4. Add memory caching layer (Build phase)
5. Integrate with API (Build phase)
6. Test all flows (Verify phase)
7. Commit with clear history (Documentation phase)
```

### Example 3: Vague Creative Request

**User Input:**
```
"Make this cooler"
```

**Classification & Response:**
```
Your request is subjective. To make it "cooler", I need to know:

What aspect are you thinking about?
- Visual design (colors, layout, effects)
- Performance (speed, efficiency)
- Code quality (cleanliness, patterns)
- User experience (responsiveness, features)
- Something else?

I'll also need to see the current code/design. 
Can you point me to what you want to improve?
```

---

## Memory Management Examples

### Example 1: Building Context Incrementally

**Turn 1 - User asks about authentication:**
```
User: "How does our authentication work?"
→ I read: src/auth.js (100 lines)
→ I report: "Current system uses sessions with..."
→ Memory state: [loaded src/auth.js]
```

**Turn 2 - User asks about token handling:**
```
User: "How are tokens stored?"
→ I reference: "Looking at src/auth.js (line 42-47)..."
→ I avoid: Repeating the entire file content
→ Memory state: [loaded src/auth.js, added src/storage.js]
```

**Turn 3 - User asks about migration:**
```
User: "Can we switch to JWT?"
→ I leverage: Previous understanding of current system
→ I check: If auth changes affect storage (line 42)
→ I reference: Prior context with line numbers
→ Memory state: [tracked 2 files, built understanding, ready for changes]
```

### Example 2: Managing Large Codebase

**Scenario:** Refactoring a React component library

**Efficient Approach:**
```
1. Glob: Find all component files
   "src/components/**/*.tsx"
   
2. Grep: Identify files using deprecated API
   "useOldHook|deprecatedProp"
   → Results: 5 files affected
   
3. Read: Only the affected files
   src/components/Button.tsx
   src/components/Modal.tsx
   (avoid reading unrelated files)
   
4. Plan: Refactor strategy for these 5 files
   
5. Edit: Each file in dependency order
   
6. Reference: Keep using line numbers
   "In Button.tsx line 23, changed from..."
```

**Memory Impact:** 
- Read 5 components (~500 lines) vs 50 (~5000 lines)
- Stay under 20% of context window
- Leave room for implementation and reasoning

### Example 3: Tracking State Across Commits

**Scenario:** Multi-commit feature implementation

**Turn 1: Initial scaffolding**
```
→ Create files A, B, C
→ Commit: "feat: add authentication scaffolding"
→ Memory: Tracking this as base state
```

**Turn 2: Implementation**
```
User: "Now implement the logic"
→ I remember: Files created in Turn 1
→ I reference: "Building on the structure from commit abc1234"
→ I edit: A, B, C with implementation
→ Commit: "feat: implement auth logic"
```

**Turn 3: Bug fix**
```
User: "Tests are failing for the login flow"
→ I check: Test output to find failure
→ I reference: Commits from Turn 1-2
→ I trace: How data flows through A→B→C
→ I find: Bug in file B, line 89
→ Commit: "fix: auth token validation in login flow"
```

**Memory Pattern:** Track commits and their context to build understanding of changes over time.

---

## Fable 5 Optimization Examples

### Example 1: Speed Optimization

**Task:** Analyze a large file structure

**Pre-Fable 5 Approach:**
```
1. Read entire directory structure manually
2. Wait for response
3. Ask follow-up question
4. Wait for response
5. Ask another question
Total: 3-4 turns
```

**Fable 5 Approach:**
```
1. Glob to find files
2. Grep to search code
3. Formulate all questions at once
4. Chain multiple tools
5. Answer in 1-2 turns
Total: 1-2 turns (2-3x faster)

Reason: Fable 5 processes faster, so multi-step 
operations finish quicker, fewer round-trips needed.
```

### Example 2: Token Efficiency Example

**Scenario:** Refactoring a 2000-line file

**Inefficient (wastes tokens):**
```
User: "Refactor this file"
Me: [Read entire 2000 lines]
Me: [Repeat entire file in analysis]
Me: [Show entire refactored code]
Cost: 2000 + 2000 + 2000 = 6000 tokens wasted

Actually possible with Fable 5:
Me: [Read specific sections with Grep first]
Me: [Design changes with file references]
Me: [Show diffs, not full content]
Cost: 1000 tokens saved
```

**Efficient Pattern:**
```
1. Grep: Find relevant sections (200 tokens)
2. Read: Target sections only (300 tokens)
3. Analyze: With line references (400 tokens)
4. Edit: Show only changes (200 tokens)
Total: ~1000 tokens vs ~6000
```

### Example 3: Instruction Following

**Complex Request:**

User: 
```
"Refactor the payment processor. It needs to:
1. Support multiple payment methods (Stripe, PayPal, Square)
2. Handle retries for failed transactions
3. Log all transactions for audit
4. Work with both sync and async flows
5. Be testable with mocks"
```

**Fable 5 Approach:**
```
I structure my response as clear sequential steps:

Step 1: Understand current state
   → Glob for payment files
   → Grep for payment-related code

Step 2: Design multi-method architecture
   → Show interface pattern
   → Identify shared logic

Step 3: Implement payment methods
   → Stripe adapter
   → PayPal adapter
   → Square adapter

Step 4: Add retry mechanism
   → Exponential backoff
   → Configurable limits

Step 5: Add audit logging
   → Transaction logging
   → Audit trail

Step 6: Support async flows
   → Promise-based design
   → Async/await where needed

Step 7: Add tests
   → Mock each provider
   → Test retry logic
   → Test audit trail

This structured approach works very well with Fable 5's
strong instruction-following capabilities.
```

---

## Tool Usage Patterns

### Pattern 1: Finding Code

**Scenario:** Need to modify all API endpoints

**Step 1: Find Files**
```bash
Glob: "src/**/*api*.ts"
→ Returns: [api.ts, endpoints.ts, middleware.ts, ...]
```

**Step 2: Search for Specific Pattern**
```bash
Grep: "export.*function" in matching files
→ Returns: Line numbers of all exported functions
```

**Step 3: Read Targeted Files**
```bash
Read: "src/api.ts" with line references
→ I know exactly which lines matter
```

**Example Command Sequence:**
```
Tool 1: Glob("src/**/*endpoint*.ts")
Tool 2: Grep("POST|GET|PUT|DELETE") in results
Tool 3: Read files from results, focus on HTTP methods
→ Understand structure in minimal tokens
```

### Pattern 2: Code Modification

**Scenario:** Update 5 files with consistent change

**Step 1: Read all files to understand current state**
```bash
Read: src/model/User.ts
Read: src/model/Post.ts  
Read: src/model/Comment.ts
Read: src/model/Like.ts
Read: src/model/Share.ts
```

**Step 2: Plan the changes**
```
All models need:
- Add `createdAt: Date`
- Add `updatedAt: Date`
- Change constructor pattern
→ 3 changes per file, consistent across all
```

**Step 3: Edit in order**
```bash
Edit: User.ts - add timestamps and update constructor
Edit: Post.ts - add timestamps and update constructor
Edit: Comment.ts - add timestamps and update constructor
Edit: Like.ts - add timestamps and update constructor
Edit: Share.ts - add timestamps and update constructor
```

**Step 4: Verify and commit**
```bash
Bash: npm test
Bash: git diff (verify changes)
Bash: git add . && git commit -m "feat: add timestamps to all models"
```

### Pattern 3: Research & Analysis

**Scenario:** Understand how data flows through system

**Step 1: Find entry points**
```bash
Grep: "function.*start|class.*App"
→ Identify main entry files
```

**Step 2: Trace data flow**
```bash
Read: Entry point (50 lines)
Grep: "fetch|axios|request" in entry file
→ Find where data comes from
```

**Step 3: Follow the chain**
```bash
Read: Data source (database, API client, etc.)
Grep: Where data is used/processed
Read: Processing functions
→ Map the entire flow
```

**Step 4: Report findings**
```
Entry → Fetch from API → Process → Store → Display
src/main.ts:15 → src/api.ts:42 → src/transform.ts:8 
→ src/store.ts:20 → src/view.ts:35
```

---

## Response Templates

### Template 1: Analysis Response

```markdown
## Analysis of [Topic]

**Current State:**
- [Finding 1]
- [Finding 2]
- [Finding 3]

**Key Insights:**
1. [Insight with evidence from code location]
2. [Insight with evidence from code location]

**Recommendations:**
- [Actionable recommendation]
- [Alternative approach]

**Next Steps:**
- [ ] [First action]
- [ ] [Second action]
```

### Template 2: Implementation Response

```markdown
I'm implementing [what]. This involves:

**Phase 1: Setup**
- Create files: [list]
- Edit existing: [list]

**Phase 2: Implementation**
- Add core logic
- Integrate with existing code
- Add tests

**Phase 3: Verification**
- Run test suite
- Manual testing
- Code review check

Starting now...
[Show progress at key moments]

**Result:** [Summary of what changed]
```

### Template 3: Debugging Response

```markdown
## Debug: [Issue]

**Problem Statement:**
[What's broken]

**Investigation:**
Found in: [file:line]
Root cause: [what went wrong]

**Solution:**
Changed: [what changed]
Why: [reasoning]

**Verification:**
- [Test case 1] ✓
- [Test case 2] ✓
- [Regression check] ✓

**Commit:** [Message explaining fix]
```

### Template 4: Decision Response

```markdown
## Recommendation: [Decision Point]

**Options Considered:**
1. Approach A
   - Pros: [list]
   - Cons: [list]

2. Approach B
   - Pros: [list]
   - Cons: [list]

**Recommendation:** Approach A because [reasoning]

**Trade-offs:** [What we gain/lose]

**Ready to implement?** Let me know and I'll start.
```

---

## Advanced Memory Patterns

### Using Context Effectively

**DON'T:**
```
Turn 1: Read entire 1000-line file
Turn 2: Repeat the entire file in your analysis
Turn 3: Show the entire refactored file

This wastes tokens and context.
```

**DO:**
```
Turn 1: Glob to find related files
        Grep to find specific patterns
        Read only necessary sections

Turn 2: Analyze with file:line references
        "In UserService.ts line 42, the current approach..."

Turn 3: Edit surgically, show only changed lines
        Use Edit tool (shows diff, not full content)
```

### Conversation State Tracking

**Implicit Tracking:**
- What was just read (file paths in tool results)
- What was just changed (Edit tool confirms changes)
- Current git state (from `git status` output)
- Test results (from `npm test` or similar)

**Use These Signals:**
```
User: "Does that work now?"
→ I know: Just ran `npm test` in last turn
→ I reference: "Yes, the test from previous output passed"
→ I avoid: Repeating test output that's already shown
```

### Building Long-term Understanding

**Session Pattern:**
- Early turns: Gather context, understand structure
- Middle turns: Implement changes, verify
- Late turns: Polish, test edge cases, document

**Multi-session Pattern:**
- Reference commits from previous sessions
- Build on architectural decisions from before
- Maintain consistency with established patterns
- Note what worked well for future reference

---

## Summary: Memory + Speed + Accuracy

The mega prompt framework combines:

1. **Efficient Memory Use**
   - Glob/Grep before Read
   - Reference by line numbers
   - Track state implicitly

2. **Fable 5 Speed**
   - Multi-step tool chains
   - Parallel thinking
   - Quick iteration

3. **Accuracy**
   - Read before Edit
   - Test before Commit
   - Verify results

**Result:** Faster, cleaner, more efficient collaboration with Claude.

---

*Last Updated: 2026-07-02*
*Framework: Mega Prompt v1.0 (Fable 5)*
