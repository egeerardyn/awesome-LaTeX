# AGENTS.md

## Project context

This repository (`egeerardyn/awesome-LaTeX`) is an **awesome list**: a curated collection of LaTeX-related resources.
The primary content is in `README.md`, where entries are listed as links plus short descriptions.

Key expectations from existing contribution guidance:
- Keep changes curated and high-signal (quality over quantity).
- Keep formatting consistent with existing list style.
- Preserve structure and ordering conventions unless a change explicitly targets structure.

## Agent guardrails for edits

When editing this repository, agents are allowed to:
- Add, remove, or refine entries when the change improves curation quality.
- Fix typos, grammar, and formatting issues.
- Repair broken links **to the same underlying resource**.

When handling links, agents must follow these strict rules:
1. **Do not change a link to a different resource/project/entity.**
   - Example of forbidden behavior: replacing a project link with a competitor or unrelated page.
2. **Allowed:** update a URL when the resource has moved, as long as it is clearly the same resource.
   - Acceptable evidence includes:
     - HTTP redirect behavior (e.g., 301/308) to the new canonical URL.
     - The original website explicitly states it has moved and points to the new location.
     - Repository/project maintainers provide an official migration notice.
3. If move evidence is unclear, keep the existing link and do not guess.
4. Prefer canonical, stable URLs (official project/docs/repo pages) over temporary or tracking links.

## Adding entries and opening pull requests

[CONTRIBUTING.md](CONTRIBUTING.md) is the source of truth for what may be added; follow its inclusion criteria. In short:
- Fill in the [pull request template](.github/pull_request_template.md) completely and truthfully. That includes disclosing **AI use** (you are an AI agent, so say so, plus how a human was involved) and any **affiliation** with the tool.
- Do not open pull requests for paid placements or promotion campaigns, even disclosed ones. They are closed.
- Search open and closed pull requests for the tool first. If one is open, do not open another.
- One item per pull request. Do not touch unrelated lines, reorder existing entries or reflow the file.
- Entry format: `- [Name](link) - Description.`, one line, under about 200 characters, capitalised, ending with a period, at the bottom of the most relevant section.
- Badges: `![foss]` only for open-source software (check for a LICENSE file). Platform badges `![mac]`, `![linux]`, `![windows]` only when the tool is *not* cross-platform (see the Legend in README.md).
- Mark paid or freemium tools in the description.
- Software and services should have about 3 months of public history; give the first release date with evidence. If yours does not, argue for the exception in the pull request instead of omitting the fact.
- GitHub projects should have about 50 stars, or other evidence that people unaffiliated with the project use it. Never inflate or invent such numbers.
- Do not submit tools you have not verified exist and work as described; never invent features, prices or URLs.

## Checks before opening a pull request

CI runs these on every pull request; run them locally first:
- `npx --yes awesome-lint@latest` must pass.
- New links must pass the link checker. Locally: `lychee --config lychee.toml README.md` (or the `lycheeverse/lychee` Docker image).

The default branch is `master`.

## Signing AI-generated text on GitHub

When you interact with this repository on GitHub, mark everything an AI wrote by ending it with the robot emoji 🤖 as a signature. This applies whether you post it yourself or a human posts it for you. It covers:
- issue and pull request comments
- review comments
- issue and pull request descriptions
- release notes

Humans then know at a glance which messages came from an AI.
- Put 🤖 at the very end of the text, after a space.
- Sign every message you write, including short replies and comments on closing.
- If a human substantially rewrites the text before posting it, they may drop the signature. Text that is posted mostly as you wrote it keeps it.
- Commits use a `Co-Authored-By:` trailer instead (see [Adding entries and opening pull requests](#adding-entries-and-opening-pull-requests) for the PR disclosure).

## Scope and safety

- Make minimal, focused changes tied to the requested task.
- Do not introduce unrelated refactors or bulk churn.
- Do not add promotional or low-quality entries.
- Preserve existing license and attribution information.
