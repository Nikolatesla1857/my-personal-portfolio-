const fs = require('node:fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('demo.html', 'utf8');
const dataStart = html.indexOf('const training=');
const modelStart = html.indexOf('\nfunction classifyLocal(', dataStart);
const modelEnd = html.indexOf('\n\nconst $=', modelStart);
assert.ok(dataStart >= 0 && modelStart > dataStart && modelEnd > modelStart, 'offline model source must exist');
const trainingSource = html.slice(dataStart, modelStart);
const modelSource = html.slice(modelStart, modelEnd);
const classifyLocal = new Function(trainingSource + modelSource + '; return classifyLocal;')();

const cases = [
  ['assignment due in college', 'Academic'],
  ['client meeting scheduled', 'Work'],
  ['bank invoice payment', 'Finance'],
  ['family birthday dinner', 'Personal'],
  ['discount coupon sale', 'Promotion'],
  ['qzxwvv unknown tokens', 'Other'],
];
for (const [message, expected] of cases) {
  assert.equal(classifyLocal(message).category, expected, message);
}
assert.equal(classifyLocal('URGENT submit assignment today').priority, 'High');
assert.equal(classifyLocal('meeting tomorrow').priority, 'Medium');
assert.equal(classifyLocal('hello there').priority, 'Low');
assert.ok(classifyLocal('A'.repeat(300)).summary.length <= 163);
assert.ok(!html.includes("fetch('/api"), 'standalone demo must not require the Python API');
assert.ok(html.includes('function validateBackup'), 'backup import validation must be present');
const validatorStart = html.indexOf('function validateBackup(');
const validatorEnd = html.indexOf("\n\n$('exportDigest')", validatorStart);
assert.ok(validatorStart >= 0 && validatorEnd > validatorStart, 'backup validator must exist');
const validateBackup = new Function(html.slice(validatorStart, validatorEnd) + '; return validateBackup;')();
const imported = validateBackup([{text:'  sample message  ',category:'Bogus',priority:'Urgent',read:1}]);
assert.equal(imported[0].text, 'sample message');
assert.equal(imported[0].category, 'Other');
assert.equal(imported[0].priority, 'Low');
assert.equal(imported[0].read, false);
assert.throws(() => validateBackup([{text:''}]));
assert.throws(() => validateBackup({items:'invalid'}));
assert.ok(html.includes('id="undoRemove"'), 'undo control must exist');
assert.ok(html.includes('lastRemoved={item:removed,index:i}'), 'removal must retain undo state');
assert.ok(html.includes('lastRemoved=null'), 'undo state must be cleared');
console.log('Offline demo smoke tests passed.');
