# Thiago Castro Skills

A public portfolio of the AI skills I build and use in growth marketing, landing pages, design review and software delivery.

Each skill is a self-contained folder of instructions that teaches an AI assistant, such as Claude, one specific method. I add new ones over time.

## Skills

### Landing pages and CRO

| Skill | What it does |
|---|---|
| [cro-optimizer](skills/cro-optimizer) | Builds, reviews and optimizes conversion pages, starting from the page goal and traffic temperature |
| [high-converting-landing-pages](skills/high-converting-landing-pages) | Plans, writes, designs and audits landing pages with evidence-based patterns, plus a readability script |
| [lp-structure](skills/lp-structure) | Defines which sections a landing page needs and in what order |
| [lp-hero-copy](skills/lp-hero-copy) | Generates and scores hero headlines and subheadlines |
| [lp-mobile-first](skills/lp-mobile-first) | Checks the first mobile screen, tap targets, readability and forms |
| [lp-page-speed](skills/lp-page-speed) | Measures load speed with PageSpeed Insights and fixes it in code |

### Copy and design quality

| Skill | What it does |
|---|---|
| [ai-slop](skills/ai-slop) | Removes the patterns that make copy read as AI-written |
| [ai-slop-design](skills/ai-slop-design) | Finds and fixes what makes pages, images, ads, logos and slides look AI-made |
| [ai-slop-web-audit](skills/ai-slop-web-audit) | Runs a full page audit with a 0-100 score, evidence and a redesign plan |

### Software delivery

| Skill | What it does |
|---|---|
| [crm-project-review](skills/crm-project-review) | Runs a four-phase review of a CRM before client delivery |
| [code-gap-detector](skills/code-gap-detector) | Finds bugs, gaps and broken logic without running the code |
| [e2e-test-generator](skills/e2e-test-generator) | Generates and runs end-to-end and unit tests |

`crm-project-review` calls the other two, so install all three together.

### Learning and prompting

| Skill | What it does |
|---|---|
| [feynman-technique](skills/feynman-technique) | Reviews your explanation and points out only what a beginner wouldn't understand |
| [prompt-creator](skills/prompt-creator) | Turns a loose request into a prompt that is ready to paste |

## How to use a skill

**Claude Code:** copy the skill folder into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

```bash
git clone https://github.com/thiagoribo/thiago_castro-skills.git
mkdir -p ~/.claude/skills
cp -r thiago_castro-skills/skills/lp-hero-copy ~/.claude/skills/
```

**Other AI tools:** add the folder to the skills directory your tool supports, or paste `SKILL.md` into your project instructions.

Then ask for the task in plain words, for example: "Write 10 headline options for my landing page."

## Repository structure

```text
skills/
└── skill-name/
    ├── SKILL.md       # instructions the AI follows (required)
    ├── references/    # supporting knowledge, read on demand
    ├── scripts/       # helper scripts
    └── assets/        # templates
```

## Feedback

This is a personal portfolio and I am its only maintainer. To suggest something or report a problem, open an issue.

## License

Available under the [MIT License](LICENSE).

## Author

Created and maintained by [Thiago Castro](https://github.com/thiagoribo).
