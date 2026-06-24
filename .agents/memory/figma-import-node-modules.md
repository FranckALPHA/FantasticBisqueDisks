---
name: Figma import corrupted node_modules
description: Figma project exports include a corrupted nested node_modules structure that causes npm ENOTEMPTY errors during install. Resolution steps documented here.
---

# Figma Import: Corrupted node_modules

## The Rule
When migrating a Figma project, the imported node_modules has a deeply nested structure (each package dir contains only a `node_modules/` subdir instead of actual files). This causes npm to fail with `ENOTEMPTY: directory not empty, rename`.

**Why:** Figma exports the project's node_modules directory but in a corrupted nested format. npm's "reify" step tries to rename old package dirs to temp names before installing, but they're non-empty.

**How to apply:** On every Figma migration, after the initial import:
1. Use `fs.rmSync('/home/runner/workspace/node_modules', {recursive: true, force: true})` via code_execution
2. Use `fs.rmSync('/home/runner/.npm', {recursive: true, force: true})` via code_execution to clear npm cache
3. Run `configureWorkflow` with `"npm install && npm run dev"` — npm will install fresh from registry
4. The first install may be slow (30s timeouts per package) — wait up to 10 minutes total
5. If a package like `fdir` is missing after install, use `installLanguagePackages` to add it

## Also Fix
- package-lock.json may have nested packages that cause issues — delete it to force fresh resolution
- The `npm run dev` script should use direct paths: `node node_modules/tsx/dist/cli.mjs server/index.ts`
- Any JSX syntax errors in Figma-exported components (e.g., incomplete `aria-label=` attributes)
