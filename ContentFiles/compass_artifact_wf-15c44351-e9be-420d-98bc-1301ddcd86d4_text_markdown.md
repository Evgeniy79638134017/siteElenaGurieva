# The complete guide to vibe coding with Claude in 2026

**Vibe coding — building software by describing what you want in natural language and letting AI generate the code — has become the dominant paradigm for AI-assisted development.** Coined by Andrej Karpathy in February 2025 in a viral post with over 4.5 million views, the term was named Collins Dictionary's Word of the Year for 2025. By early 2026, ~41% of all new code is AI-generated, and 25% of Y Combinator's Winter 2025 batch shipped codebases that were 95%+ AI-written. Claude has emerged as the leading tool for this workflow: Anthropic's own latest product (Cowork) was built entirely via vibe coding with Claude Code, and Claude Code now writes ~90% of its own codebase at Anthropic. This guide distills the most current best practices from Anthropic's official documentation, community experts, and real-world case studies into an actionable reference for building software with Claude.

---

## What vibe coding actually means and why it matters

Karpathy's original definition was deliberately casual: *"You fully give in to the vibes, embrace exponentials, and forget that the code even exists."* He described accepting all AI-generated code without reading diffs, copy-pasting error messages with no commentary, and working around bugs by asking for random changes. He explicitly called it suitable for "throwaway weekend projects."

The practice has since evolved into a spectrum. Simon Willison draws a critical line: if you review, test, and understand every line the AI wrote, that's not vibe coding — that's using an LLM as a typing assistant. Karpathy himself now prefers the term **"agentic engineering"**, emphasizing that orchestrating AI agents well is a genuine skill. The 2026 consensus treats vibe coding as a continuum from pure exploration ("just vibing" on prototypes) to production-grade AI-assisted development where the developer acts as architect and the AI as an extremely fast junior engineer.

The core workflow converges across all major guides into five phases: **Research → Plan → Execute → Review → Ship**. You describe features in natural language with context and constraints, review the AI's plan before any code is written, let Claude implement in stages, test and iterate through conversation, and commit working code at each checkpoint. The critical mindset shift is that **you own the WHAT and WHY; Claude handles the HOW**.

---

## Claude Projects: your persistent workspace on claude.ai

Projects on claude.ai are self-contained workspaces that combine three elements: **custom instructions** (a persistent system prompt shaping Claude's behavior), **knowledge files** (documents Claude can reference in any conversation), and **conversations** (all chats within the project share the same configured context). They're available on all plans — free accounts get 5 projects, paid plans get unlimited.

Setting up a project involves creating it from the sidebar, writing project instructions, uploading knowledge files, and then starting conversations. Claude's **200,000-token context window** is shared between uploaded files, conversation history, and responses. Individual files can be up to **30 MB**, and you can upload unlimited files to project knowledge. When knowledge fits within the context window, files load directly into context for maximum quality. When it exceeds capacity — or at approximately **13+ files** based on community testing — Claude automatically switches to **RAG mode**, expanding effective capacity by roughly 10x while using a `project_knowledge_search` tool to retrieve relevant information on demand.

Project customization stacks in three layers: **Profile Preferences** (account-wide, loaded first for every conversation), **Project Instructions** (project-specific, loaded on top), and **Styles** (controlling communication format). Don't repeat universal rules in every project — put those in profile preferences. Project instructions should contain only what's specific to that project. Critically, **Claude cannot see the project name or description** — it only reads instructions and knowledge files. Previous conversations within a project are not accessible from new conversations; only the knowledge base persists across chats.

Content in projects is cached and doesn't count against usage limits when reused, giving projects a major efficiency advantage over regular chats. You can also sync GitHub repositories directly into project knowledge, connect Google Docs, and move existing chats into projects.

---

## Writing system instructions that actually work

The system instructions (custom instructions) you write for a Claude project are the single highest-leverage configuration you can make. They consume tokens in every conversation, so they must be concise and specific. The best coding project instructions follow a consistent structure.

**Start with project context in 1-2 lines**, then specify the tech stack explicitly: language, framework, database, and deployment target. Follow with coding conventions — type safety requirements, naming conventions, import/export patterns, error handling expectations, and testing strategy. Include build, test, lint, and deploy commands. Add behavioral rules like "follow existing patterns before introducing new ones" and "if unsure about a library or API, say so." End with an explicit "Do NOT" list — telling Claude what to avoid is often more effective than positive instructions.

Here's a proven template synthesized from community experts:

```
This project is a [language/framework] application.
Tech stack: [e.g., Python 3.12, FastAPI, SQLite, deployed on AWS]

Conventions:
* Use type hints on all function signatures
* Tests go in /tests mirroring the /src structure
* No ORM — raw SQL with parameterized queries
* Never commit API keys or credentials. Use env vars.

When suggesting code:
* Follow existing patterns before introducing new ones
* Include error handling. No bare except clauses.
* If you're unsure about a library or API, say so.

When debugging:
* Ask for the error message and relevant code first
* Don't guess at fixes without seeing the actual error.

Do NOT:
* Suggest switching frameworks unless I ask
* Give generic advice when project-specific guidance exists
* Skip error handling or validation in code suggestions
```

Three anti-hallucination additions from Anthropic's own documentation dramatically improve reliability: **"If you don't know something, say so explicitly. Do not guess."**, **"Only answer based on the provided documents/context."**, and **"When citing sources, include enough detail that I can verify them independently."**

For Claude 4.x models specifically, Anthropic notes that the model takes instructions more literally than previous versions. Instead of `Create an analytics dashboard`, you need `Create an analytics dashboard. Include as many relevant features and interactions as possible. Go beyond the basics.` Providing context for rules also helps: instead of `NEVER use ellipses`, try `Your response will be read aloud by a text-to-speech engine, so never use ellipses since the engine can't pronounce them.`

---

## Templates and prompt patterns that produce the best results

The most effective prompt patterns for vibe coding with Claude fall into a few proven structures. **XML-structured prompts** reportedly improve code quality by 30-40% over conversational prompts. Claude excels when you separate `<project_context>`, `<task>`, `<specifications>`, `<constraints>`, and `<acceptance_criteria>` into distinct tagged sections.

The **5-part prompt recipe** that experienced vibe coders converge on includes: (1) a one-sentence **goal** stating the outcome, (2) **context** with exact files, commands, or directories, (3) **constraints** specifying what cannot change, (4) **verification** criteria for proving completion, and (5) **next actions** requesting a plan before edits. Every effective coding prompt needs all five elements.

Five core prompt patterns from the community work well when stacked 2-3 at a time:

- **Context Priming** establishes stack, conventions, and constraints before any code request
- **Constraint Injection** explicitly states what's NOT allowed
- **Incremental Scaffolding** defines types first, then implements, then layers in error handling as separate prompts
- **Example-Driven Specification** provides concrete input/output examples: "Write a function where fn(input) returns output and fn(edge) returns fallback"
- **Role and Review Framing** assigns a specific expert role and asks Claude to review its own output against criteria before presenting

The **self-refine technique** is particularly powerful: first generate code, then ask Claude to "review the code you just wrote and identify potential issues with security, error handling, performance, and edge cases," then ask it to refactor based on its own analysis. This three-step pattern catches significantly more issues than a single generation pass.

For larger features, the **interview-first pattern** from Anthropic's official best practices shifts prompt engineering effort from you to Claude: *"I want to build [brief description]. Interview me in detail. Ask about technical implementation, UI/UX, edge cases, and tradeoffs. Don't ask obvious questions — dig into the hard parts I might not have considered. Keep interviewing until we've covered everything, then write a complete spec."*

An important anti-overengineering prompt that many experts recommend including in system instructions: *"Only make changes that are directly requested or clearly necessary. Don't add features, refactor code, or make 'improvements' beyond what was asked. Don't create helpers or utilities for one-time operations. The right amount of complexity is the minimum needed for the current task."*

---

## Project architecture and the CLAUDE.md file

For Claude Code (the terminal-based agentic tool), the **CLAUDE.md** file replaces project instructions and is the single most impactful element for vibe coding effectiveness. Placed at the project root, Claude Code reads it automatically at the start of every session. Arize AI demonstrated that optimizing CLAUDE.md content improved SWE-bench scores by **5.19% generally and 10.87% for repository-specific optimization** — purely through better instructions.

Keep CLAUDE.md **under 200 lines** — beyond that, compliance degrades. Use a WHAT/WHY/HOW structure: what the project is, why architectural decisions were made, and how to work on it (build commands, test commands, deployment processes). Make instructions specific and verifiable: "Use 2-space indentation" beats "Keep formatting clean." Leave formatting enforcement to linters rather than putting formatting rules in CLAUDE.md. Run `/init` to auto-generate a starter file, then refine it manually.

CLAUDE.md files support a **memory hierarchy** that combines rather than replaces at each level: `~/.claude/CLAUDE.md` for global personal preferences, `/project-root/CLAUDE.md` for project conventions, subdirectory-level files for module-specific rules, `CLAUDE.local.md` for personal preferences (gitignored), and `.claude/rules/*.md` for conditional rules activated by glob patterns. Auto-memory (`MEMORY.md`) captures preferences Claude learns from your interactions over time.

The recommended project structure for vibe coding includes a `docs/` folder for extended context like architecture docs and implementation plans, referenced with `@docs/filename.md` when needed rather than bloating CLAUDE.md. Use markdown checkboxes in `plan.md` files for task tracking — Claude Code can check them off as it completes work. Write plans to external files instead of keeping everything in chat history, which both preserves state across sessions and reduces context consumption.

---

## Building websites: from landing pages to full sites

For static and content websites, **Astro 5** paired with **Cloudflare Pages** has emerged as the top recommendation. One developer built 5 complete websites in two weekends using this stack, including one in just 23 minutes. For interactive websites and landing pages, **React + Vite + Tailwind CSS** is the default stack Claude generates, while **Next.js App Router + shadcn/ui** works best when you need server-side rendering or eventual full-stack capabilities.

The key to avoiding "AI slop" in website generation is front-loading design decisions. Gather inspiration first in tools like Canva or FigJam, create a design system document (one developer wrote 300+ lines of style guidelines), and have Claude suggest unique fonts rather than defaulting to overused options. Budget roughly a week for a polished landing page if you care about quality — couple-of-hours results inevitably look generic.

A proven step-by-step workflow: set up a project folder with source content (PDFs, markdown, images, brand assets), give Claude a detailed first prompt describing the site purpose and design preferences, preview with the dev server, iterate on contrast and layout issues, run accessibility and security audits (ideally as parallel agents), then deploy to Cloudflare Pages or GitHub Pages. For responsive design, specify mobile-first requirements explicitly — Claude won't automatically prioritize responsive layouts unless asked.

The prompt structure that works best for websites is outcome-focused rather than implementation-focused. Instead of "Create an HTML file, then add CSS, then make it responsive," say "Build a clean homepage for a cybersecurity tools site. I want a bold hero section, trust signals, category blocks, a featured tools section, and a simple footer. Use a modern sans-serif font, dark theme with cyan accents."

---

## Building full applications: the recommended stack and workflow

The "gold standard" vibe coding stack for full-stack applications in 2026 is **Next.js (App Router) + shadcn/ui + Supabase (database, auth, storage) + Stripe (payments) + Resend (email) + Vercel (deployment)**. A critical principle governs framework selection: **the more opinionated the framework, the better it vibes with AI.** Opinionated frameworks like Wasp reduce boilerplate by 60-80% and have one obvious place to put code, eliminating decisions the AI would otherwise make inconsistently. Wasp's auth configuration replaces 500-800 lines of typical auth code with 8 lines of config.

**Supabase** has become the default database and auth choice for vibe coding, offering PostgreSQL with Row Level Security, built-in authentication, real-time subscriptions, and an official Claude connector. The most important rule: **build auth early and don't vibe code it.** Use framework-provided authentication solutions. Enable Row Level Security before adding features, not after. Make webhook handling idempotent using processed event IDs.

Build applications in phases rather than all at once. Phase 1 covers the MVP foundation (auth + one core table + CRUD + deployment). Phase 2 adds data safety (RLS policies, validation). Phase 3 handles email and storage. Phase 4 adds billing (Stripe Checkout + webhooks + subscription gating). Each phase should be independently deployable and testable.

Three essentials for full-stack development with Claude Code: run the dev server as a **background task** so Claude can see results, install **Chrome DevTools MCP** for browser automation and debugging, and use **llms.txt** files for context-efficient documentation access (100 tokens vs 5,000-10,000 for an MCP server). The Writer/Reviewer pattern — one Claude session writes code, another reviews it with fresh context — significantly improves code quality for complex features.

Real case studies demonstrate the speed: an embedded developer built a full-stack AI app with auth, payments, and AI integration in 2 days, compressing what would have been 7 months of development. An enterprise data visualization project produced ~5,000 lines of production code in 10 hours.

---

## Claude Artifacts: interactive prototyping in the browser

Artifacts are Claude's built-in feature for creating substantial, standalone content in a dedicated panel on claude.ai. They support **React components** (with state management, Tailwind, and live preview), **HTML/CSS/JavaScript pages**, **data visualizations** via Recharts, **SVG images**, **Mermaid diagrams**, and **formatted documents**. The artifact sandbox comes pre-loaded with React, Tailwind CSS, shadcn/ui, Recharts, Lucide React icons, and Three.js.

As of mid-2025, artifacts can embed **Claude's AI capabilities**, turning them into interactive AI-powered apps. Users authenticate with their own Claude account, and usage counts against each user's subscription. This enables AI-powered games, coaching apps, and creative tools without API keys. MCP integration (October 2025+) allows artifacts to connect to Google Calendar, Gmail, Slack, and Asana. Persistent storage (20 MB limit, text-only) lets artifacts store data across sessions for published artifacts.

Artifacts have important limitations for vibe coding: they're constrained to a **single file** with no multi-file project structure, they **can't make external API calls** (except via MCP on paid plans), they have **no backend or database**, and Claude defaults to React — making code harder to reuse outside the artifacts environment. Prefix prompts with "no react" if you want plain HTML/JavaScript.

Best practices include being very specific about components ("Create a React component with two input fields, a dropdown menu, and a submit button" rather than "make a form"), uploading reference screenshots or wireframes, working iteratively from simple to complex, leveraging the pre-loaded libraries, and using the "Try fixing with Claude" button when errors occur. The **claude-artifact-runner** tool lets you run artifacts locally with `npx run-claude-artifact my-app.tsx` and even build them for deployment as single HTML files.

---

## Claude Code: the terminal-based agentic coding assistant

Claude Code is Anthropic's flagship coding tool — an AI agent that operates from the terminal, autonomously reading files, running commands, making changes, and working through multi-step problems. Unlike claude.ai chat, it sees everything in your project folder without manual uploads, creates multi-step plans and executes them autonomously, directly manipulates files and manages git, and **does things** rather than just talking about them.

**Installation** is straightforward with the native installer: `curl -fsSL https://claude.ai/install.sh | bash` on macOS/Linux or `irm https://claude.ai/install.ps1 | iex` on Windows PowerShell. It requires a Claude Pro ($20/month), Max ($100-200/month), or API key. Claude Code runs in the terminal, VS Code/Cursor/Windsurf extensions, JetBrains IDEs, a desktop app, the web at claude.ai/code, iOS, and even Slack.

Key commands include `claude` to start an interactive session, `/init` to generate a CLAUDE.md file, `/compact` to compress conversation and save context (with optional instructions like `/compact retain error handling patterns`), `/plan` for architect mode, `/clear` for fresh context, and `/diff` to show current changes. **Shift+Tab** cycles through permission modes (normal → auto-accept → plan mode). Extended thinking activates through keywords: "think" for basic reasoning, "think hard" for ~10,000 token budget, and **"ultrathink"** for ~32,000 tokens — match the thinking level to problem complexity to avoid wasting tokens.

Context management is the most critical skill for Claude Code. Performance degrades as context fills: work freely at 0-50%, pay attention at 50-70%, use `/compact` at 70-90%, and `/clear` is mandatory above 90%. Quality actually starts degrading around **147,000-152,000 tokens** — about 25% below the advertised 200K limit due to the "lost-in-the-middle" problem. Use `/clear` between distinct tasks, start fresh sessions rather than continuing endlessly, and delegate large-output tasks to **subagents** that run in their own isolated context windows.

Claude Code's comparison against Cursor shows complementary strengths: Claude Code achieves **78% first-pass correctness** versus Cursor's 73% on a 100-task benchmark, excels at complex refactoring and multi-file changes, and supports up to 1M token contexts. Many developers use both — Claude Code for heavy lifting (architecture, refactoring, test generation) and Cursor for daily inline editing.

---

## The ten most dangerous mistakes in vibe coding

The research reveals consistent failure patterns that derail vibe coding projects:

**Vague prompts produce vague code.** Typing "build me a search feature" produces code missing pagination, fuzzy matching, error handling, and observability. Write specs with context, intent, constraints, examples, and verification criteria — treat every feature like a product requirement.

**Letting AI be the architect is catastrophic.** One developer asked Claude for a notification system and got polling every 30 seconds — fine for 10 users, generating 333 requests/second at 10,000. Another asked for Supabase auth and got Firebase instead. You must stay in the architect role; AI is the fast junior developer.

**Building complex features in one shot fails consistently.** A 45-minute generation across dozens of files produces nothing that works because everything is interdependent and untestable. Breaking into independently deployable phases takes less total time and each phase works immediately.

**Not committing before AI operations is unrecoverable.** One developer asked Claude to change a five-word error message. Claude touched 12 files, renamed functions, refactored validation logic, and crashed the app. Without a prior commit, reversal took 50 minutes. `git commit` before every significant AI operation takes 5 seconds and gives you a clean revert point.

**AI builds only the happy path.** AI-generated code is dangerously optimistic — it assumes the database is always up, the network is always fast, and users always send valid JSON. **62% of AI-generated code contains security flaws** according to the Cloud Security Alliance. A developer auditing a clean-looking card-fetch endpoint found 4 vulnerabilities: no ownership check, sensitive data exposure, no rate limiting, and no access logging. Security, edge cases, and test coverage don't happen unless you ask for them separately.

**Context window saturation causes hallucinations.** Around messages 30-40, Claude starts duplicating functions already written, forgetting conventions, hallucinating file paths, and importing from packages that don't exist. **Slopsquatting** — where AI hallucinated package names get registered by attackers with malicious payloads — has become a real supply-chain attack vector, with hallucination rates around 20-30% for package names.

**The 80/20 wall kills projects.** AI-generated code works brilliantly for the first 80% of a project. The last 20% — edge cases, integrations, production hardening — requires exactly the skills these tools promised you wouldn't need. Stack Overflow data reveals a **66% "productivity tax"** when experienced developers clean up AI-generated code. The METR study from July 2025 found experienced developers using AI took **19% longer** on tasks despite believing they were 20% faster.

**Over-engineering and scope creep from AI** are constant hazards. Claude sometimes adds features, refactors code, and introduces unnecessarily complex patterns that nobody asked for. Always check `git diff` after operations and include anti-overengineering instructions in your system prompt.

---

## Conclusion: the emerging discipline of agentic engineering

Vibe coding in 2026 is no longer just "vibing" — it's an emerging engineering discipline with clear best practices and well-documented failure modes. The developers who succeed treat it as **architecture-driven AI-assisted development**: they write specs before prompts, plan before executing, commit before every AI operation, and review everything that ships.

The most impactful practices are deceptively simple. A well-crafted CLAUDE.md file under 200 lines reduces corrections by 40%. Plan Mode before every feature prevents architectural drift. The self-refine technique (generate → critique → refactor) catches 3-4x more issues than single-pass generation. Multi-pass focused reviews (security, performance, edge cases, maintainability separately) routinely catch 12+ issues versus 3-4 from a single review pass.

The tools have matured dramatically — Claude Code's subagents, hooks, skills, and hierarchical memory system make it a genuine development platform rather than a chatbot — but the fundamental insight hasn't changed since Karpathy's original post. Vibe coding makes you faster at producing code. It does not make you faster at producing *correct, secure, maintainable software* unless you bring the judgment, architecture sense, and review discipline that the AI cannot provide. As one experienced practitioner put it: "AI didn't make me a faster coder. It made me a better architect."