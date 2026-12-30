// First-pass triage of new pull requests; see .github/workflows/triage.yml.

const BLOCKED_DOMAINS = ['booktemplatespro.com'];

const MESSAGES = {
  paid: "Thanks, but we don't accept paid placements or campaign submissions, even when disclosed " +
    '(see [CONTRIBUTING.md](../blob/master/CONTRIBUTING.md#inclusion-criteria)), so this is closed automatically. 🤖',
  template: 'Thanks for the suggestion. This pull request does not use our ' +
    '[pull request template](../blob/master/.github/pull_request_template.md), so it is closed automatically. ' +
    'You are welcome to open a new one with every section filled in. 🤖',
};

const stripComments = (text) => (text || '').replace(/<!--[\s\S]*?-->/g, '');

const headings = (text) =>
  stripComments(text).split(/\r?\n/).filter((line) => line.startsWith('## ')).map((line) => line.trim().toLowerCase());

function admitsPayment(text) {
  const visible = stripComments(text);
  if (/promotedby/i.test(visible)) return true;
  // The answer follows the template's question and may continue on the next line.
  return /^[-*] *Paid placement *(\([^)]*\))? *:[^a-z]*yes\b/im.test(visible);
}

/** Returns 'paid', 'template' or null (leave the pull request open). */
function triage({ title, body, template, addedLines }) {
  const added = addedLines.join('\n').toLowerCase();
  if (admitsPayment(`${title}\n${body || ''}`) || BLOCKED_DOMAINS.some((domain) => added.includes(domain))) {
    return 'paid';
  }
  const present = new Set(headings(body));
  return headings(template).every((heading) => present.has(heading)) ? null : 'template';
}

async function run({ github, context, core }) {
  const pr = context.payload.pull_request;
  if (['OWNER', 'MEMBER', 'COLLABORATOR'].includes(pr.author_association) || pr.user.login === 'dependabot[bot]') {
    return core.info(`Skipping pull request by ${pr.user.login}.`);
  }

  const files = await github.paginate(github.rest.pulls.listFiles, { ...context.repo, pull_number: pr.number });
  const addedLines = files.flatMap((file) =>
    (file.patch || '').split('\n').filter((line) => line.startsWith('+')));
  const template = require('fs').readFileSync('.github/pull_request_template.md', 'utf8');

  const verdict = triage({ title: pr.title, body: pr.body, template, addedLines });
  if (!verdict) return core.info('No reason to close.');

  core.info(`Closing: ${verdict}.`);
  await github.rest.issues.createComment({ ...context.repo, issue_number: pr.number, body: MESSAGES[verdict] });
  await github.rest.pulls.update({ ...context.repo, pull_number: pr.number, state: 'closed' });
}

module.exports = { run, triage };
