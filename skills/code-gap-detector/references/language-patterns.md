# Language-Specific Patterns

## JavaScript / TypeScript (React, Next.js, Vue, Node)

### Finding all data-fetching calls
```bash
grep -rn "useEffect\|useSWR\|useQuery\|trpc\." src/ --include="*.tsx" --include="*.ts"
```

### Finding Prisma / database calls (missing error handling)
```bash
grep -rn "prisma\.\|\.create(\|\.findMany(\|\.update(\|\.delete(" src/ --include="*.ts"
```

### Finding Supabase calls
```bash
grep -rn "supabase\.\|\.from(\|\.select(\|\.insert(\|\.upsert(" src/ --include="*.ts"
```

### Next.js specific — API routes without error handling
```bash
grep -rn "export default\|export async function" pages/api/ src/app/api/ --include="*.ts" 2>/dev/null
# Each handler should have a try/catch wrapping the entire body
```

---

## Python (Django, FastAPI, Flask)

### Finding all database queries
```bash
grep -rn "\.objects\.\|session\.query\|db\.execute\|\.filter(\|\.get(" . --include="*.py" | grep -v migration | grep -v test
```

### Finding missing try/except around external calls
```bash
grep -rn "requests\.\|httpx\.\|urllib" . --include="*.py"
# Check each for surrounding try/except
```

### Finding hardcoded secrets
```bash
grep -rn "SECRET_KEY\s*=\s*['\"][^'\"]\|password\s*=\s*['\"][^'\"]" . --include="*.py"
```

---

## Common Calculation Patterns to Review

### CRM-specific formulas to always verify manually:
- Win rate: `won / (won + lost)` — needs to handle division by zero
- Average deal size: `total_value / deal_count` — deal_count could be zero
- Pipeline value: sum of all open deals — verify currency/float handling
- Conversion by stage: `converted / entered` — both must be integers

### Numeric coercion issues (JavaScript)
```javascript
// DANGER: inputs from forms are always strings
const price = document.getElementById('price').value // "99.90" (string!)
const quantity = document.getElementById('quantity').value // "3" (string!)
const total = price * quantity // This works by accident: JS coerces both to number
const total2 = price + quantity // WRONG: "99.903" (string concatenation!)

// SAFE:
const total = parseFloat(price) * parseInt(quantity)
// or
const total = Number(price) * Number(quantity)
```

Flag any `+` operator used between two values that come from form inputs, URL params, or API responses without explicit numeric conversion.
