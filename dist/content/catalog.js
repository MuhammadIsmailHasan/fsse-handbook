const byId = id => document.getElementById(id);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const [syllabus, inventory, specials] = await Promise.all(['syllabus.json','inventory.json','special-modules.json'].map(async name => {
  const response = await fetch(name);
  if (!response.ok) throw Error(`Tidak dapat memuat ${name}`);
  return response.json();
}));
byId('totals').textContent = `${inventory.modules.length} modul · ${inventory.lectures} topik · ${inventory.steps.toLocaleString('id-ID')} langkah · ${inventory.quizQuestions} soal kuis · ${inventory.assignments} dokumen tugas · ${specials.length} materi tambahan`;
const entries = [];
syllabus.modules.forEach((module, m) => module.weeks.forEach((week, w) => week.topics.forEach((topic, t) => {
  entries.push({title: topic.title, info: `${module.title} / Week ${week.weekNumber} / ${topic.steps.length} langkah`,
    href:`/?topic=${m},${w},${t}`, text:JSON.stringify(topic).toLowerCase(), steps:topic.steps,
    lecture: `lectures/${topic.steps[0].id.replace(/-step-.*$/, '')}.json`, m,w,t});
})));
const assignmentFiles = await (await fetch('assignment-index.json')).json();
for (const item of assignmentFiles) entries.push({title:item.title, info:'Dokumen tugas / checkpoint', href:`assignments/${item.filename}`, text:item.text.toLowerCase()});
for (const special of specials) entries.push({title:special.title, info:`Materi tambahan / ${special.steps.length} langkah`, href:`/?special=${encodeURIComponent(special.id)}`, text:JSON.stringify(special).toLowerCase()});
let shown = 30;
function render() {
  const query = byId('search').value.trim().toLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  const matches = entries.filter(item => words.every(word => item.text.includes(word)));
  byId('status').textContent = `${matches.length} topik/dokumen${query ? ' cocok dengan pencarian' : ' tersedia'}.`;
  byId('results').innerHTML = matches.slice(0,shown).map(item => {
    const steps = query && item.steps ? item.steps.map((step,s) => ({step,s})).filter(({step}) => words.every(word => JSON.stringify(step).toLowerCase().includes(word))).slice(0,8) : [];
    return `<article><small>${escape(item.info)}</small><h3><a href="${escape(item.href)}">${escape(item.title)}</a></h3>${steps.length ? `<ul>${steps.map(({step,s}) => `<li><a href="/?topic=${item.m},${item.w},${item.t}&step=${s}">${escape(step.title)}</a> <small>${escape(step.type)}</small></li>`).join('')}</ul>` : ''}</article>`;
  }).join('');
  byId('more').hidden = shown >= matches.length;
}
byId('search').addEventListener('input', () => {shown=30; render();});
byId('more').addEventListener('click', () => {shown+=30; render();});
render();
