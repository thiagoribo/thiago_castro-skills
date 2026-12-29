# Phase 1 — Structure Mapping Reference

## Mapping Checklist

Run each item below and record findings. Don't skip items even if they seem obvious.

### 1.1 File Tree
```bash
find <root> -type f | grep -v node_modules | grep -v .git | grep -v .next | sort
```
Count total files. If more than 80, note that the project is large and prioritize entry points.

### 1.2 Package / Dependency Check
```bash
cat package.json          # Node projects
cat requirements.txt      # Python projects
cat Gemfile               # Ruby projects
```
Flag any packages that:
- Are pinned to a very old version (>2 major versions behind)
- Have known security issues
- Are listed but appear unused in the code

### 1.3 Environment Variables
```bash
cat .env.example   # or .env.local, .env.development
```
List every variable expected. Then check whether each one is actually used somewhere in the code. Flag any that are referenced in code but not in the env file — these will silently break in production.

### 1.4 Database / Data Layer
Identify:
- What database is used (SQLite, PostgreSQL, Supabase, Firebase, etc.)
- Where the schema is defined (migrations, Prisma schema, models folder)
- Which tables/collections exist and what they represent
- Whether seed data exists for testing

### 1.5 Routes / Pages Inventory
For each route or page:
| Route | File | Purpose | Has Auth Guard? |
|-------|------|---------|----------------|
| /     | ...  | ...     | Yes/No          |

Flag any route that should be protected but isn't.

### 1.6 Component / Module Map
List the main reusable components or modules and their purpose. Flag any component that seems to duplicate the function of another.

---

## Output Format for REVIEW.md

```markdown
## 1. Project Structure

**Stack:** [frontend framework] + [backend/API] + [database] + [auth]
**Total files:** X
**Entry points:** [list]

### Main modules
| Module | Location | Purpose |
|--------|-------------|--------|
| ...    | ...         | ...    |

### Critical dependencies
- [library]: [version] — [note, if any]

### Expected environment variables
- [VAR_NAME]: [present/missing] — [note]

### Routes/Pages
| Route | Protected? | Note |
|------|-----------|------------|
| ...  | ...       | ...        |

### ⚠️ Alerts from this phase
- [finding 1]
- [finding 2]
```
