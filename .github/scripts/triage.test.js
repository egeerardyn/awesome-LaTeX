const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { triage } = require('./triage');

const template = fs.readFileSync(path.join(__dirname, '..', 'pull_request_template.md'), 'utf8');
const question = /^- Paid placement.*$/m.exec(template)[0].replace(/<!--.*-->/, '');
const verdict = (body, addedLines = []) => triage({ title: 'Add X', body, template, addedLines });
const filled = (answer) => template.replace(/^- Paid placement.*$/m, question + answer);

test('closes pull requests that skip the template', () => {
  assert.strictEqual(verdict(null), 'template');
  assert.strictEqual(verdict('Adds X.'), 'template');
  assert.strictEqual(verdict(template.replace('## Checklist', '')), 'template');
  assert.strictEqual(verdict(template.replace(/\r?\n/g, '\r\n')), null);
});

test('reads the paid placement answer, not the question', () => {
  assert.strictEqual(verdict(template), null);
  assert.strictEqual(verdict(filled('no.')), null);
  assert.strictEqual(verdict(filled('**Yes**, $10')), 'paid');
  assert.strictEqual(verdict(filled('\n  yes')), 'paid');
});

test('closes campaign submissions that do not answer the question', () => {
  assert.strictEqual(verdict('Listed via promotedby.ai'), 'paid');
  assert.strictEqual(verdict(template, ['+- [B](https://www.BookTemplatesPro.com/) - Templates.']), 'paid');
});
