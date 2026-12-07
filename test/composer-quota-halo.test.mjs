import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createComposerQuotaHalo } from '../desktop/composer-quota-halo.mjs';

const now = 1_800_000_000_000;
const windowAt = (minutes, used, resetsAt = now / 1000 + 30) => ({ minutes,used,resetsAt });
const sample = (limitId, five, week) => ({ limitId, primary:five, secondary:week });
const shared = sample('codex',windowAt(300,27),windowAt(10080,65));
const model = sample('gpt-6.2-sol',windowAt(300,50),windowAt(10080,81));
const { reading, outline } = createComposerQuotaHalo();

test('exact model and shared quotas, auto lower allowance, explicit periods and threshold boundaries', () => {
  assert.equal(reading([shared, model], 'GPT 6.2 Sol','auto',now).remaining,19);
  assert.equal(reading([shared, model], 'GPT 6.2 Sol','auto',now).color,'#ef4444');
  assert.equal(reading([shared, model], 'GPT 6.2 Sol','five',now).color,'#14b8a6');
  assert.equal(reading([shared, model], 'other','week',now).remaining,35);
  assert.equal(reading([shared, model], 'other','week',now).color,'#f59e0b');
  assert.equal(reading([sample('codex',windowAt(300,80))], null,'auto',now).color,'#f59e0b');
  assert.equal(reading([sample('codex',windowAt(300,100))], null,'auto',now).remaining,0);
});

test('stale/invalid allowance is not shown or replaced with another model', () => {
  assert.equal(reading([model], 'unknown','auto',now), null);
  assert.equal(reading([sample('codex',windowAt(300,35,now / 1000))], null,'five',now), null);
  assert.equal(reading([sample('codex',windowAt(300,101),windowAt(10,0))], null,'auto',now), null);
  assert.equal(reading([sample('codex',windowAt(300,0),windowAt(10080,21,now / 1000))], null,'auto',now).remaining,100);
});

test('outline starts at top-left, follows rectangular and rounded frames and respects stroke width', () => {
  assert.match(outline(340,100,{},4), /^M2\.25 2\.25 H337\.75 /);
  assert.match(outline(340,100,{ borderTopLeftRadius:'20px' }), /^M20 1\.25 H338\.75 /);
  assert.notEqual(outline(340,100,{}), outline(340,160,{}));
  assert.equal(outline(2,2,{},4), '');
});
