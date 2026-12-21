const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const acorn = require('/usr/share/nodejs/acorn');

const base = path.resolve(__dirname, '..');
const original = path.resolve(base, '../fsse-handbook-copy/dist');
const bundleName = 'assets/index-CZkitYHn.js';
const source = fs.readFileSync(path.join(original, bundleName), 'utf8');
const ast = acorn.parse(source, {ecmaVersion: 'latest', sourceType: 'module'});
const declarations = new Map();
const functions = new Map();
for (const statement of ast.body) {
  if (statement.type === 'VariableDeclaration') {
    for (const d of statement.declarations) if (d.id.type === 'Identifier') declarations.set(d.id.name, d.init);
  }
  if (statement.type === 'FunctionDeclaration') functions.set(statement.id.name, statement);
}
const expression = name => {
  const n = declarations.get(name);
  if (!n) throw new Error(`Missing declaration: ${name}`);
  return source.slice(n.start, n.end);
};
const json = value => JSON.stringify(value, null, 2) + '\n';
const save = (relative, value) => {
  const target = path.join(base, relative);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, value);
};

// Resolve the bundle's lecture registry; a few lectures use legacy step IDs.
function readLiteral(node) {
  if (node.type === 'Literal') return node.value;
  if (node.type === 'TemplateLiteral' && !node.expressions.length) return node.quasis[0].value.cooked;
  if (node.type === 'Identifier') return readLiteral(declarations.get(node.name));
  if (node.type === 'ArrayExpression') return node.elements.map(readLiteral);
  if (node.type === 'ObjectExpression') return Object.fromEntries(node.properties.map(p => [p.key.name ?? p.key.value, readLiteral(p.value)]));
  if (node.type === 'ArrowFunctionExpression') return readLiteral(node.body);
  if (node.type === 'UnaryExpression' && node.operator === '-') return -readLiteral(node.argument);
  if (node.type === 'UnaryExpression' && node.operator === '!') return !readLiteral(node.argument);
  if (node.type === 'CallExpression') {
    if (node.callee.type === 'Identifier' && node.callee.name === 'c') return readLiteral(node.arguments[0]);
    if (node.callee.object?.name === 'JSON' && node.callee.property?.name === 'parse') return JSON.parse(readLiteral(node.arguments[0]));
    if (node.callee.object?.name === 'Object' && node.callee.property?.name === 'assign') return Object.assign(...node.arguments.map(readLiteral));
  }
  throw new Error(`Unsupported content expression: ${node.type}`);
}
const lectures = new Map();
for (const [filename, module] of Object.entries(readLiteral(declarations.get('la')))) {
  const value = module.default;
  const key = path.basename(filename, '.json');
  if (lectures.has(key)) throw new Error(`Duplicate lecture: ${key}`);
  lectures.set(key, value);
  save(`dist/content/lectures/${key}.json`, json(value));
}

const syllabus = vm.runInNewContext(`(${expression('da')})`, {
  H(key) {
    if (!lectures.has(key)) throw new Error(`Missing lecture: ${key}`);
    return lectures.get(key);
  }
}, {timeout: 10000});
const assignments = vm.runInNewContext(`(${expression('fa')})`, {}, {timeout: 10000});
const special = vm.runInNewContext(`(${expression('Sa')})`, {}, {timeout: 10000});
save('dist/content/syllabus.json', json(syllabus));
save('dist/content/special-modules.json', json(special));
for (const [name, markdown] of Object.entries(assignments)) save(`dist/content/assignments/${path.basename(name)}`, markdown);
save('dist/content/assignment-index.json', json(Object.entries(assignments).map(([name,text]) => ({filename:path.basename(name),title:text.split('\n')[0].replace(/^#+\s*/, ''),text}))));

const allSteps = [...lectures.values()].flat();
const referenced = syllabus.modules.flatMap(m => m.weeks.flatMap(w => w.topics.flatMap(t => t.steps)));
if (new Set(referenced.map(s => s.id)).size !== allSteps.length) throw new Error('Syllabus and lecture coverage do not match');
const stepsByType = {};
for (const step of allSteps) stepsByType[step.type] = (stepsByType[step.type] || 0) + 1;
const questions = allSteps.reduce((n, step) => n + (step.content.questions?.length || 0), 0);
const inventory = {
  source: 'https://fsse-handbook.revou.tech/',
  capturedOn: '2026-11-24',
  scope: 'All curriculum, assignment, and special-module data embedded in the publicly delivered application bundle; remote services and linked sites excluded.',
  modules: syllabus.modules.map(m => ({id: m.id, title: m.title, weeks: m.weeks.length,
    topics: m.weeks.reduce((n, w) => n + w.topics.length, 0)})),
  lectures: lectures.size,
  steps: allSteps.length,
  stepsByType,
  quizQuestions: questions,
  assignments: Object.keys(assignments).length,
  specialModules: special.map(m => ({id: m.id, title: m.title, steps: m.steps?.length || 0})),
};
save('dist/content/inventory.json', json(inventory));

// Adapt only this independent local copy. No original service is accessed.
const replacements = [];
function replaceFunction(name, replacement) {
  const n = functions.get(name);
  if (!n) throw new Error(`Missing function: ${name}`);
  replacements.push({start: n.start, end: n.end, replacement});
}
replaceFunction('gP', 'function gP(){return(0,w.jsx)(ee,{children:(0,w.jsx)(fP,{})})}');
replaceFunction('BN', 'function BN(){return(0,w.jsxs)(`a`,{href:`/content/catalog.html`,className:`guide-button`,"aria-label":`Arsip Materi`,title:`Materi lengkap dan pencarian lokal`,children:[(0,w.jsx)(`span`,{children:`📚`}),(0,w.jsx)(`span`,{children:`Arsip Materi`})]})}');
const platform = functions.get('fP');
replaceFunction('fP', source.slice(platform.start,platform.end)
  .replace('[te,ne]=(0,x.useState)(!0),[re,ie]=(0,x.useState)(!0)', '[te,ne]=(0,x.useState)(()=>window.innerWidth>767),[re,ie]=(0,x.useState)(()=>window.innerWidth>767)'));
for (const name of ['LN', 'RN', 'zN']) {
  const n = declarations.get(name);
  replacements.push({start: n.start, end: n.end, replacement: 'null'});
}
let local = source;
for (const r of replacements.sort((a,b) => b.start-a.start)) local = local.slice(0,r.start)+r.replacement+local.slice(r.end);
fs.mkdirSync(path.join(base, 'dist'), {recursive: true});
for (const file of fs.readdirSync(original)) fs.cpSync(path.join(original,file), path.join(base,'dist',file), {recursive:true});
save(`dist/${bundleName}`, local);
save('dist/index.html', fs.readFileSync(path.join(original,'index.html'),'utf8')
  .replace('<title>FSSE Handbook</title>', '<title>FSSE Handbook — Salinan Lokal</title>')
  .replace('    <script type="module"', '    <script src="/local-entry.js"></script>\n    <script type="module"'));
console.log(json(inventory));
