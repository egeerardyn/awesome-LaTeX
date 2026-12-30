These guidelines have been adapted from [awesome CONTRIBUTING](https://github.com/sindresorhus/awesome/blob/master/contributing.md) and the [awesome manifesto](https://github.com/sindresorhus/awesome/blob/master/awesome.md).

# Contribution Guidelines

## Table of Contents

- [Adding to this list](#adding-to-this-list)
- [Only awesome is awesome](#only-awesome-is-awesome)
- [Comment on why something is awesome](#comment-on-why-something-is-awesome)
- [Inclusion criteria](#inclusion-criteria)
- [Guidelines](#guidelines)

## Adding to this list

If you want something to be included on `awesome-LaTeX`, try to only add actual awesome stuff in your pull requests. After all, it's a curation, not a collection.

But **what is awesome?**

## Only awesome is awesome

Research if the stuff you're including is actually awesome. Put only stuff on the list you can personally recommend and rather leave stuff out than include too much.

## Comment on why something is awesome

Apart from suggesting a particular item, you should also inform your readers *why* it's on the list and how they will benefit from it.

## Inclusion criteria

These criteria apply to every new entry. Fill in the whole [pull request template](.github/pull_request_template.md), including its checklist. Pull requests that skip it or leave placeholders in it are closed. New pull requests that drop the template's headings, or that are paid placements, are closed automatically.

- **LaTeX first.** The entry must be made for LaTeX users, or be a widely used tool with solid LaTeX support (such as Pandoc or Zotero). General multi-tool websites, and research or writing suites where LaTeX is one feature among many, are not a fit.
- **No paid placements.** Pull requests that are part of a promotion campaign, or that earn you a reward if they are accepted, are closed, even when this is disclosed. Working for the project you add is fine; being paid for the listing is not.
- **Disclose affiliation.** If you wrote, maintain, work for or are otherwise paid by the project you are adding, say so in the pull request. Self-promotion is fine when it is disclosed.
- **Disclose AI use.** If AI was used to build the tool, or to write the pull request itself, say so and briefly say how. AI-generated tools and pull requests are welcome; pull requests that hide AI use are not and will be closed.
- **About 3 months of public history.** As a guideline, a project should have been publicly available and actively developed for at least 3 months before it is added. An exception is possible when nothing on the list covers what the tool does, or when there is real urgency for the LaTeX community to have it now rather than in a few months. State the date of the first public release and link to evidence for it (first release, repository or web archive capture); for closed-source tools, a changelog or archive capture will do. Exceptions must be argued for in the pull request, and they remain the exception, not the rule: in a section that is already well covered, such as editors, a new combination of features is not enough. This criterion is for software and services, not for articles, tutorials, books and similar resources. Pull requests that are too young are usually closed with an invitation to resubmit later.
- **Evidence that others find it useful.** For a project on GitHub, about 50 stars is the guideline. Below that, or for tools hosted elsewhere, point to other evidence: a recommendation by someone not affiliated with the project, download or install numbers, inclusion in TeX Live or another distribution, or independent reviews and articles. Stars are only an indication: having enough of them does not guarantee inclusion, and bought stars get the pull request closed. Like the 3-month guideline, this is for software and services.
- **Mark paid tools.** Commercial and freemium tools are welcome if they are LaTeX-specific, but the description must say so (e.g. `Freemium.` or `Paid ($30/yr, 7-day trial).`).
- **No duplicates.** Check the list for tools that already do the same thing, and explain in the pull request how yours differs. Also search the open **and closed** pull requests for the tool's name. If one is open, comment there instead of opening another. If one was closed, link to it and say what has changed since.
- **Links must pass CI.** The link checker and `awesome-lint` must pass on your pull request.

## Guidelines

Please ensure your pull request adheres to the following guidelines:

- Search previous suggestions before making a new one, as yours may be a duplicate.
- Please only add/remove one (1) item per pull request.
- Please ensure your items are formatted consistently with the rest, e.g. as `[List Name](link) - Description.`, with a one-line description that starts with a capital letter and ends with a period.
- Keep the description under about 200 characters. Say what the tool is and what sets it apart; leave the full feature list to its website.
- Link additions should be added to the bottom of the relevant category. The list is not in alphabetical order.
- New categories or improvements to the existing categorization are welcome.
- Please update the table of contents as needed.
- Check your spelling and grammar.
- Make sure your text editor is set to remove trailing whitespace.
- Self-promotion can be okay, but _only_ if you clearly state your involvement (see [Inclusion criteria](#inclusion-criteria)).
- The pull request and commit should have a useful title.

Finally, **thank you for your suggestions!**
