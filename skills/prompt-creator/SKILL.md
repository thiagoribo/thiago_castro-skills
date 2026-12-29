---
name: prompt-creator
description: "Creates, reviews or improves prompts that are ready to paste into an AI model. Use for 'write me a prompt', 'improve this prompt', 'prompt to do X', system prompts, and project or agent instructions."
---

# Prompt Creator

Turns a loose request into a prompt the model can carry out without guessing. The deliverable is a prompt that is ready to paste, not a lesson on prompting. Do not perform the task the prompt describes unless the user asks.

## Process

1. **Identify what already exists.** Pull the goal, audience, material, format and constraints from the request and the conversation.
2. **Ask only what changes the result.** Three questions at most, all at once. If a reasonable assumption works, proceed and say so. Data only the user has becomes a `[FILL IN: ...]` field, never an invented value.
3. **Build the prompt** with the structure below, using only the blocks that help.
4. **Review** it against the checklist.
5. **Deliver** it in the format at the end.

## Structure

Default order: role, context, material, examples, task, format, success criteria.

```text
You are [specific role, in one sentence].

<context>
[Situation, audience, goal and the reason behind the important rules]
</context>

<material>
[Source data, text or documents]
</material>

<examples>
<example>[example of the desired result]</example>
</examples>

<task>
[Action verb + exact deliverable + quantity]
[What to do if information is missing]
</task>

<format>
[Structure, length, language, tone]
</format>

<success_criteria>
[Verifiable conditions of a good result]
</success_criteria>
```

Match the size of the task:
- **Simple:** 2 to 5 sentences, no tags. Don't inflate a small request.
- **Medium or recurring:** the structure above.
- **Long documents:** documents at the top, each in a `<document>` with `<source>` and `<document_content>`, and the task at the end. Ask for the relevant passages to be quoted before any conclusion.
- **System prompt or agent:** role, context, when to use each tool, what needs confirmation (irreversible actions or anything visible to others) and when the task is done.

## Writing rules

- **Explain why a rule exists.** The model applies the reason to cases you didn't foresee. Instead of "never use ellipses", write "a speech synthesizer will read this text, so don't use ellipses".
- **Say what to do**, not only what to avoid. "Write in flowing paragraphs" works better than "don't use markdown".
- **Ask for the action.** "Rewrite this page" gets the deliverable. "Can you suggest improvements?" gets suggestions.
- **Be measurable.** Replace "short" with "up to 80 words" and "several options" with "10 options".
- **Examples:** 3 to 5, relevant and varied, when tone or format matters. If the user has none, leave a field to fill in, or write examples and say they are illustrative.
- **Normal tone.** Avoid "CRITICAL", "MANDATORY" and all caps, because newer models tend to overreact to them. Prefer "use X when...".
- **Don't micromanage reasoning.** Number the steps only when order or completeness matters.
- **No contradictions and no spare rules.** Newer models follow instructions literally. Remove whatever doesn't change the result.
- **Tags:** descriptive, consistent names, always closed.

## Model differences

Consider these only when the user names the model or uses the API. The notes date from December 2026. Check Anthropic's documentation if a detail is decisive.

- **Self-check** ("verify before finishing") helps with code and math, but leave it out of prompts for Claude Opus 5, which already verifies by default.
- **Claude Opus 5** can run long: ask for concision explicitly.
- **Claude Sonnet 5.6** follows formatting rules very closely: include only the ones that should apply.
- **API:** prefilling the last response stopped working with Claude 4.6. Ask for the format in the instructions or use structured outputs.

## Reviewing an existing prompt

Keep the user's intent and rules. Deliver the full improved version, then up to 3 main changes with the reason for each. If the prompt is already good, say so and change little.

## Checklist

- Could a colleague with no context carry it out without asking questions?
- Are the deliverable, quantity and format explicit?
- Do the important rules have a reason?
- Can the success criteria be verified?
- Does it say what to do when data is missing?
- Is anything repeated, contradictory or invented?

## Delivery format

1. The prompt in a single code block, ready to copy.
2. Below it, in 3 lines at most: what to fill in and which assumptions were made.

Write the prompt in the user's language unless asked otherwise. If the final result should be in another language, state it in `<format>`.

## Example

**Request:** "write me a prompt to generate Google Ads headlines for a laundromat"

**Deliverable:**

```text
You are a senior Google Ads copywriter for local services.

<context>
Client: a laundromat in [FILL IN: city] with a pickup and delivery service.
Goal: get pickup orders. People searching for self-service are not a fit,
because that click spends budget and doesn't become an order.
</context>

<material>
[FILL IN: offer, prices, differentiators, search terms]
</material>

<task>
Write 15 headlines for a responsive search ad.
Use only information from the material. If a detail is missing, list it at the end.
</task>

<format>
Table: headline | character count | angle (price, speed, convenience).
</format>

<success_criteria>
Every headline has 30 characters or fewer. At least 5 mention pickup or delivery.
</success_criteria>
```

Fill in the city and the material. I assumed the focus is pickup orders.
