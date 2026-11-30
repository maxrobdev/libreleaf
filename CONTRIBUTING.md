# Contributing to LibreLeaf

Thank you for helping me make lawful, free books easier for people to find. I welcome focused fixes, accessibility improvements, tests, documentation, and integrations with reputable public-domain or properly licensed catalogues.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

For a small correction, feel free to open a pull request directly. For a larger feature, new catalogue, or architectural change, please open an issue first so we can agree on the problem and scope before either of us spends significant time on it.

A proposed catalogue source should:

- Have a clear, credible basis for distributing or linking to its material
- Identify whether an item is downloadable, borrowable, or preview-only
- Offer stable documentation or a supported API where practical
- Allow LibreLeaf to present honest source attribution
- Not primarily facilitate access to unauthorised copies

LibreLeaf intentionally excludes piracy-focused torrent indexes, shadow libraries, and deceptive download intermediaries. Contributions adding or disguising those sources will not be accepted.

## Local development

You will need Node.js 22.13 or later and npm.

```bash
git clone https://github.com/maxrobdev/libreleaf.git
cd libreleaf
npm install
npm run dev
```

Before submitting a change, run the relevant checks:

```bash
npm run lint
npm run build
npm test
```

If a check fails for a reason unrelated to your change, explain it clearly in the pull request rather than silently skipping it.

## Pushes, GitHub releases and website deploys

Push to your working branch as often as you need. An open pull request runs one CI check and newer pushes cancel superseded runs. Markdown-only contributions under `docs/` or at the repository root skip the website build. MCP-only changes run lint and the MCP suite. Shared code, dependency and website changes run the full suite. Website documentation rendered from `content/` is part of the website build.

To publish a GitHub release, use **Releases → Draft a new release** and generate notes, or run the command below with a new version and the full SHA of a tested main commit. GitHub creates the tag and notes. Tags and releases have no website build or deployment workflow.

```sh
gh release create VERSION --target FULL_COMMIT_SHA --generate-notes
```

The production site uses manual uploads. Keep Git-based deployments, previews and build hooks disconnected. The Netlify ignore rule also skips ordinary Git-triggered builds if someone links a repository later. Build hooks bypass that rule.

For an approved website release, compare its SHA with the published deploy message first. If the site needs an update, run `npm ci` and `npm run build:netlify` locally on a clean checkout of that SHA. Upload the tested artifact once with `netlify deploy --site libreleaf-books --prod --no-build --dir dist/netlify --functions netlify/functions --message "FULL_COMMIT_SHA"`. Confirm the published deploy, homepage and function inventory before retrying a failed command.

MCP runs on the user's machine or their own host. Keep MCP handlers and long-lived streams out of Netlify functions. The production artifact test lists the four website functions. Review changes to that list for request duration and credit impact.

## Making a good change

- Keep each pull request focused on one problem.
- Preserve the distinction between **download**, **borrow**, and **preview**.
- Keep source names and destination URLs visible and trustworthy.
- Use UK English in reader-facing copy and documentation.
- Keep the interface usable by keyboard and assistive technology.
- Avoid adding tracking, dark patterns, account requirements, or unnecessary dependencies.
- Add or update tests when behaviour changes.
- Never commit credentials, private reader data, generated build output, or dependency folders.

For catalogue integrations, handle timeouts and partial outages gracefully. One unavailable source should not prevent a healthy source from returning results.

## Commit and pull request guidance

Use short, descriptive commit messages, for example:

```text
fix: label preview-only Open Library results
feat: add keyboard focus to format menu
docs: clarify ebook rights by country
```

In your pull request, explain:

- What problem you are solving
- What changed
- How you tested it
- Any privacy, accessibility, rights, or third-party API considerations
- Screenshots for visible interface changes

By contributing, you agree that your contribution will be licensed under the project's [MIT Licence](LICENSE).
