# Context and Spec-Driven Development - The AIDLC Skill

> Context engineering and spec-driven development are the core skill of AI-native delivery: how to write specs, steer agents, and review their output well.

Source: https://aidlc.guru/context-engineering/

---

The Core Skill

# Context & Spec-Driven Development

When an agent can write the code, the leverage moves upstream - to how clearly you describe the work and how rigorously you review it. Context engineering is the defining developer skill of the agentic era.

This page covers what belongs in an agent's context and what does not, how to manage that context while a long task runs, and a spec-driven loop that keeps the spec, the tests and the code in step. It ends with what lies beyond the repository: a context graph across your systems, and the move from supplying context to stating intent.

![A specification document focused through a lens into a glowing AI core](https://aidlc.guru/images/pages/context-engineering.png)

## Why Context Became the Skill

An agent is only as good as the context it is given. The same model will produce throwaway code from a vague prompt and production-ready code from a precise one. The difference is not the model - it is the spec, the constraints, and the surrounding information the agent can see.

"Vibe coding" - accepting whatever an agent produces and hoping it works - is the failure mode of this era. The discipline that replaces it has two halves: writing context well so the agent does the right thing, and reviewing rigorously so nothing wrong slips through. Both are human skills, and both get more valuable as agents get more capable.

## What Goes Into Good Context

### Intent & Acceptance

What you are building and how you will know it is done. Clear goals and acceptance criteria keep the agent aimed at the outcome, not just a literal instruction.

### Constraints & Conventions

Your stack, patterns, coding standards, and the things never to do. This is what a persistent project context file (an AGENTS.md, a CLAUDE.md, a rules file) is for.

### Relevant Code & Docs

The files, interfaces, and examples the task touches - pulled in when the task reaches them, not loaded up front. MCP connections and a searchable repository let the agent fetch the real system on demand instead of guessing, and instead of drowning in everything you might have pasted.

### Guardrails

What the agent may and may not touch, which commands need approval, and where to stop and ask. Boundaries are part of the spec, not an afterthought.

### Scope

A task small enough to review in one sitting. Tightly scoped work produces diffs you can actually understand - the opposite of a thousand-line surprise.

### Feedback Loop

Tests, types, and lint the agent can run to check itself. The faster the agent can verify its own work, the less it depends on you to catch every mistake.

## Managing Context While It Runs

Everything above is what you write before the agent starts. The other half of the skill is what happens to that context over a long session, because a full window is not a well-supplied one - accuracy and recall fall as the token count grows. These are the techniques the major harnesses now ship for holding quality across a long run - compaction runs automatically as the window fills, memory tools persist notes outside it, and tool definitions load on demand rather than up front. The skill is no longer doing them by hand; it is knowing which one a session needs and what each one silently drops.

### Compaction

When a session nears the window limit, the older turns are replaced with a summary and work continues. Harnesses now do this automatically, and some run it server-side, so the question is not whether it happens but what it drops - which is the practical argument for putting standing constraints in an instruction file that reloads, rather than in a message halfway up the conversation.

### Retrieval on demand

Let the agent fetch a file, a schema, or a ticket at the moment it needs it instead of loading everything up front. The up-front dump feels thorough and costs recall; the agent that goes and looks keeps a smaller, sharper window.

### Notes outside the window

Have the agent write findings and decisions to files as it goes. State that lives on disk survives compaction and a restart; state that lives only in the conversation does not, and rediscovering it is the expensive part of a long task.

### Subagent isolation

Hand a side task that would flood the session - a wide search, a log trawl, a survey of unfamiliar files - to a subagent with its own window, and take back only the summary. The main thread keeps its context for the work you are actually reviewing.

## A Spec-Driven Loop

1

### Write the Spec

State intent, constraints, scope, and acceptance criteria before any code. The spec is the artifact you iterate on - cheap to change here, expensive to change later.

2

### Let the Agent Plan

Have the agent restate the plan before executing. A wrong plan is far cheaper to correct than a wrong diff.

3

### Execute & Self-Check

The agent implements the task and runs the feedback loop - tests, types, lint - fixing what it can before it reaches you. This is where the industry landed through 2026: spec-driven development became the enterprise answer to vibe coding, and verification is scaling from 'the agent ran the tests' toward machine-checkable invariants the spec declares up front.

4

### Review the Diff

Read every change with judgment. Where the output is wrong, the fix is usually upstream - sharpen the spec or context and run again.

### Capture What You Learned

Fold recurring corrections back into your persistent context file so the next task starts smarter. Good context compounds.

![A five-step loop: Write the spec, Agent plans, Execute and self-check, Review the diff, Capture learnings, with a dashed return from review to spec.](https://aidlc.guru/images/figures/context-engineering-spec-driven-loop.png)

## Beyond the Repository: A Context Graph

An instruction file and a good spec cover one repository and one task. The context a senior engineer carries is wider: who owns this code, which decision it came from, which services depend on it, what the team said about it last month. At organization scale that context lives in the tracker, the docs, the meeting recordings, and chat, not in the repo.

The next layer up is a context graph: those systems of record connected to the code and exposed to agents through MCP or a CLI, behind a permissions layer so an agent can see exactly what the person it acts for can see. Agent sessions write back into the same graph, so the context compounds instead of staying in one developer's head.

### Start in the repo

Instruction files, skills, and curated retrieval decide what reaches a given session. They are cheap, reviewable, and immediately useful, so they come first.

### Then connect the org

The graph decides what is available to retrieve. [The AI-Native SDLC](https://aidlc.guru/ai-native-sdlc/#context-graph) page covers it as the first of two platform investments.

## Where It Fits in AIDLC

Context engineering is not a sixth phase - it is the thread running through all five. The [Analyze](https://aidlc.guru/phases/analyze/) and [Ideate](https://aidlc.guru/phases/ideate/) phases produce the spec; [Develop](https://aidlc.guru/phases/develop/) and [Launch](https://aidlc.guru/phases/launch/) execute against it with agents; [Curate](https://aidlc.guru/phases/curate/) feeds what you learn back into the context for next time.

Going Further

## From Context to Intent

Context engineering gets an agent the information it needs. The next question is sharper: what does success actually mean? Defining measurable objectives, constraints, tool permissions, and stop rules - so an agent achieves a goal rather than merely completing a task - is its own emerging discipline, sometimes framed as the wave after context engineering.

For a deeper treatment of writing intent into executable specifications, see [Intent Engineering](https://intentengineering.dev/) - a companion resource on aligning AI agents with business outcomes.

## Frequently Asked Questions

Context engineering is the practice of curating what an AI agent sees: the smallest high-signal set of intent and acceptance criteria, relevant code and docs, constraints and conventions, guardrails, and a feedback loop it can run. More context is not better - accuracy and recall fall as the window fills - so it is the upstream work that determines whether agent output is production-ready or throwaway.

Vibe coding means prompting loosely and accepting whatever the agent returns. Spec-driven development inverts that: you write a clear specification first, have the agent plan and execute against it, and review every diff with judgment. The spec gives you something concrete to iterate on and to hold the output accountable to.

Yes - more than ever for the parts that matter. You may type fewer lines, but you cannot write a good spec, set sensible guardrails, or review an agent's diff without understanding the code and the system. Engineering judgment is exactly what context engineering depends on.

## Direct Agents With Discipline

See how context and review run through every phase of the AIDLC framework.

[Learn AIDLC](https://aidlc.guru/learn/) [The Develop Phase](https://aidlc.guru/phases/develop/)
