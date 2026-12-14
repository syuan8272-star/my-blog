// Builds src/data/packs/gen-*.txt from open data. Run: node scripts/build-packs.mjs [wikidata|people|elements|trivia|all]
// Sources: Wikidata (CC0), Open Trivia DB (CC BY-SA 4.0), Periodic-Table-JSON.
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../src/data/packs/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const UA = { 'User-Agent': 'doomlearner-pack-builder/1.0 (open-data flashcards)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (s) => String(s).replace(/\s+/g, ' ').trim();
// pack lines are "a | b": reject anything that would break parsing or look like a directive/comment
const ok = (s) => s && s.length >= 2 && s.length <= 160 && !/ \| |^[@#]|^Q\d+$|\{[01]\}/.test(s);

async function sparql(q, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: UA, signal: AbortSignal.timeout(70000) });
      if (r.ok) return (await r.json()).results.bindings;
      if (r.status === 429) await sleep(15000);
    } catch {}
    await sleep(4000);
  }
  return null;
}

const pack = (file, topic, blocks) => {
  let t = '';
  for (const b of blocks) {
    if (!b.rows.length) continue;
    t += `\n@topic ${topic}\n@sub ${b.sub}\n`;
    t += b.fwd ? `@fwd ${b.fwd}\n` + (b.rev ? `@rev ${b.rev}\n` : '@rev\n') : '@plain\n';
    t += b.rows.map(([a, c]) => `${a} | ${c}`).join('\n') + '\n';
  }
  writeFileSync(new URL(file, OUT), t.trimStart());
  const n = blocks.reduce((s, b) => s + b.rows.length, 0);
  console.log(`${file}: ${n} rows`);
};

// ---------- Wikidata ----------
// job: type = Wikidata class, prop = property, kind = label|year, sl = min sitelinks (fame filter)
const asLabel = (b) => clean(b.vLabel?.value ?? '');
const asYear = (b) => { const m = /^(-?\d{1,4})-/.exec(b.v?.value ?? ''); return m && +m[1] > 0 ? String(+m[1]) : ''; };

async function job({ type, prop, kind = 'label', sl, sub, fwd, max = 3, extra = '', nameVar = 'iLabel', cap = 1200 }) {
  const q = `SELECT ?i ?iLabel ?cn ?v ?vLabel ?s WHERE { ?i wdt:P31 wd:${type}; wdt:${prop} ?v; wikibase:sitelinks ?s. ${extra} FILTER(?s>=${sl})
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`;
  const rows = await sparql(q);
  if (!rows) { console.log(`FAILED ${type} ${prop}`); return { sub, fwd, rows: [] }; }
  const by = new Map(); // label -> {ids, vals}
  for (const b of rows) {
    const name = clean(b[nameVar]?.value ?? ''), val = kind === 'year' ? asYear(b) : kind === 'raw' ? clean(b.v?.value ?? '') : asLabel(b);
    if (!ok(name) || !val || /^Q\d+$/.test(val)) continue;
    const e = by.get(name) ?? { ids: new Set(), vals: new Set(), s: 0 };
    e.ids.add(b.i.value); e.vals.add(val); e.s = Math.max(e.s, +b.s.value); by.set(name, e);
  }
  const out = [];
  for (const [name, e] of by) {
    if (e.ids.size > 1 || e.vals.size > max) continue; // ambiguous title, or too many answers to be a fair card
    const val = [...e.vals].join(', ');
    if (ok(val)) out.push([name, val, e.s]);
  }
  out.sort((x, y) => y[2] - x[2]).splice(cap); // keep the most famous (most Wikipedia languages)
  console.log(`  ${sub}: ${out.length}`);
  return { sub, fwd, rows: out };
}

const OCC = [ // occupation, Q-id, label for "famous as"
  ['actor', 'Q33999', 'an actor'], ['singer', 'Q177220', 'a singer'], ['film director', 'Q2526255', 'a film director'],
  ['footballer', 'Q937857', 'a footballer'], ['basketball player', 'Q3665646', 'a basketball player'], ['tennis player', 'Q10833314', 'a tennis player'],
  ['racing driver', 'Q378622', 'a racing driver'], ['boxer', 'Q11338576', 'a boxer'], ['golfer', 'Q11303721', 'a golfer'], ['chess player', 'Q10873124', 'a chess player'],
  ['baseball player', 'Q10871364', 'a baseball player'], ['cricketer', 'Q12299841', 'a cricketer'], ['ice hockey player', 'Q11774891', 'an ice hockey player'],
  ['writer', 'Q36180', 'a writer'], ['poet', 'Q49757', 'a poet'], ['painter', 'Q1028181', 'a painter'], ['sculptor', 'Q1281618', 'a sculptor'], ['photographer', 'Q33231', 'a photographer'],
  ['composer', 'Q36834', 'a composer'], ['rapper', 'Q2252262', 'a rapper'], ['comedian', 'Q245068', 'a comedian'], ['architect', 'Q42973', 'an architect'],
  ['physicist', 'Q169470', 'a physicist'], ['chemist', 'Q593644', 'a chemist'], ['mathematician', 'Q170790', 'a mathematician'], ['biologist', 'Q864503', 'a biologist'],
  ['astronomer', 'Q11063', 'an astronomer'], ['inventor', 'Q205375', 'an inventor'], ['engineer', 'Q81096', 'an engineer'], ['economist', 'Q188094', 'an economist'],
  ['philosopher', 'Q4964182', 'a philosopher'], ['psychologist', 'Q212980', 'a psychologist'], ['explorer', 'Q11900058', 'an explorer'], ['astronaut', 'Q11631', 'an astronaut'],
  ['politician', 'Q82955', 'a politician'], ['monarch', 'Q116', 'a monarch'], ['military leader', 'Q47064', 'a military officer'], ['entrepreneur', 'Q131524', 'an entrepreneur'],
  ['screenwriter', 'Q28389', 'a screenwriter'], ['animator', 'Q266569', 'an animator'], ['video game designer', 'Q210167', 'a video game designer'],
];

const OCC_TOPIC = {
  sports: ['footballer', 'basketball player', 'tennis player', 'racing driver', 'boxer', 'golfer', 'chess player', 'baseball player', 'cricketer', 'ice hockey player'],
  entertainment: ['actor', 'film director', 'comedian', 'screenwriter', 'animator'],
  music: ['singer', 'composer', 'rapper'],
  creativity: ['writer', 'poet', 'painter', 'sculptor', 'photographer', 'architect'],
  science: ['physicist', 'chemist', 'mathematician', 'biologist', 'astronomer', 'astronaut', 'psychologist'],
  technology: ['inventor', 'engineer', 'entrepreneur'],
  gaming: ['video game designer'],
}; // everything else -> history
const topicOf = (occ) => Object.keys(OCC_TOPIC).find((t) => OCC_TOPIC[t].includes(occ)) ?? 'history';

async function people() {
  const sets = {}; // topic -> {famous, country, born}
  const seen = new Set();
  for (const [occ, qid, label] of OCC) {
    const set = (sets[topicOf(occ)] ??= { famous: [], country: [], born: [] });
    const q = `SELECT ?p ?pLabel ?cLabel ?b ?s WHERE { ?p wdt:P31 wd:Q5; wdt:P106 wd:${qid}; wikibase:sitelinks ?s. FILTER(?s>=45)
      OPTIONAL { ?p wdt:P27 ?c } OPTIONAL { ?p wdt:P569 ?b }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`;
    const rows = await sparql(q);
    if (!rows) { console.log('FAILED people', qid); continue; }
    const per = new Map();
    for (const r of rows) {
      const name = clean(r.pLabel?.value ?? '');
      if (!ok(name) || /^Q\d+$/.test(name)) continue;
      const e = per.get(name) ?? { ids: new Set(), c: new Set(), b: new Set(), s: +r.s.value };
      e.ids.add(r.p.value);
      if (r.cLabel && !/^Q\d+$/.test(r.cLabel.value)) e.c.add(clean(r.cLabel.value));
      const y = /^(-?\d{1,4})-/.exec(r.b?.value ?? ''); if (y && +y[1] > 0) e.b.add(String(+y[1]));
      per.set(name, e);
    }
    let n = 0;
    for (const [name, e] of per) {
      if (e.ids.size > 1 || seen.has(name)) continue; // same name = different people, skip rather than guess
      seen.add(name); n++;
      set.famous.push([name, label.replace(/^an? /, '').replace(/^./, (c) => c.toUpperCase()), e.s]);
      if (e.c.size === 1) set.country.push([name, [...e.c][0], e.s]);
      if (e.b.size === 1) set.born.push([name, [...e.b][0], e.s]);
    }
    console.log(`  people/${qid}: ${n}`);
    await sleep(1500);
  }
  return sets;
}

async function wikidata() {
  const J = async (list) => { const r = []; for (const j of list) { r.push(await job(j)); await sleep(1500); } return r; };
  const emit = (file, topic, bs) => pack(file, topic, bs);

  const entertainment = await J([
    { type: 'Q11424', prop: 'P57', sl: 22, sub: 'Movie directors', fwd: 'Who directed the film {0}? => {1}.' },
    { type: 'Q11424', prop: 'P577', kind: 'year', sl: 22, sub: 'Movie years', fwd: 'In what year was the film {0} released? => {1}.' },
    { type: 'Q11424', prop: 'P495', sl: 30, sub: 'Movie origins', fwd: 'Which country is the film {0} from? => {1}.' },
    { type: 'Q5398426', prop: 'P449', sl: 14, sub: 'TV networks', fwd: 'Which network first aired the TV series {0}? => {1}.' },
    { type: 'Q5398426', prop: 'P580', kind: 'year', sl: 14, sub: 'TV years', fwd: 'In what year did the TV series {0} premiere? => {1}.' },
    { type: 'Q5398426', prop: 'P495', sl: 14, sub: 'TV origins', fwd: 'Which country is the TV series {0} from? => {1}.' },
    { type: 'Q7725634', prop: 'P50', sl: 20, sub: 'Book authors', fwd: 'Who wrote {0}? => {1}.' },
    { type: 'Q8261', prop: 'P50', sl: 14, sub: 'Novel authors', fwd: 'Who wrote the novel {0}? => {1}.' },
    { type: 'Q8261', prop: 'P577', kind: 'year', sl: 14, sub: 'Novel years', fwd: 'In what year was the novel {0} first published? => {1}.' },
    { type: 'Q8274', prop: 'P50', sl: 8, sub: 'Manga', fwd: 'Who created the manga {0}? => {1}.' },
    { type: 'Q1107', prop: 'P577', kind: 'year', sl: 8, sub: 'Anime years', fwd: 'In what year did the anime {0} come out? => {1}.' },
    { type: 'Q95074', prop: 'P1080', sl: 10, sub: 'Fictional characters', fwd: 'Which fictional universe is {0} from? => {1}.' },
    { type: 'Q95074', prop: 'P1441', sl: 10, sub: 'Fictional characters', fwd: 'In which work does the character {0} appear? => {1}.' },
  ]);
  emit('gen-entertainment.txt', 'entertainment', entertainment);

  const music = await J([
    { type: 'Q482994', prop: 'P175', sl: 12, sub: 'Albums', fwd: 'Who released the album {0}? => {1}.' },
    { type: 'Q482994', prop: 'P577', kind: 'year', sl: 12, sub: 'Album years', fwd: 'In what year was the album {0} released? => {1}.' },
    { type: 'Q134556', prop: 'P175', sl: 12, sub: 'Singles', fwd: 'Which artist released the single {0}? => {1}.' },
    { type: 'Q7366', prop: 'P175', sl: 12, sub: 'Songs', fwd: 'Which artist is known for the song {0}? => {1}.' },
    { type: 'Q7366', prop: 'P86', sl: 12, sub: 'Songs', fwd: 'Who composed the piece {0}? => {1}.' },
    { type: 'Q215380', prop: 'P495', sl: 14, sub: 'Bands', fwd: 'Which country is the band {0} from? => {1}.' },
    { type: 'Q215380', prop: 'P136', sl: 14, sub: 'Bands', fwd: 'What genre is the band {0} known for? => {1}.' },
    { type: 'Q215380', prop: 'P571', kind: 'year', sl: 14, sub: 'Bands', fwd: 'In what year was the band {0} formed? => {1}.' },
  ]);
  emit('gen-music.txt', 'music', music);

  const gaming = await J([
    { type: 'Q7889', prop: 'P178', sl: 10, sub: 'Video games', fwd: 'Which studio developed the video game {0}? => {1}.' },
    { type: 'Q7889', prop: 'P577', kind: 'year', sl: 10, sub: 'Video game years', fwd: 'In what year was the video game {0} released? => {1}.' },
    { type: 'Q7889', prop: 'P136', sl: 14, sub: 'Video game genres', fwd: 'What genre is the video game {0}? => {1}.' },
    { type: 'Q8076', prop: 'P176', sl: 6, sub: 'Consoles', fwd: 'Which company made the {0}? => {1}.' },
  ]);
  emit('gen-gaming.txt', 'gaming', gaming);

  const creativity = await J([
    { type: 'Q3305213', prop: 'P170', sl: 10, sub: 'Famous paintings', fwd: 'Who painted {0}? => {1}.' },
    { type: 'Q3305213', prop: 'P571', kind: 'year', sl: 10, sub: 'Painting years', fwd: 'Around which year was {0} painted? => {1}.' },
    { type: 'Q860861', prop: 'P170', sl: 10, sub: 'Sculptures', fwd: 'Who made the sculpture {0}? => {1}.' },
    { type: 'Q41176', prop: 'P84', sl: 14, sub: 'Architecture', fwd: 'Who designed {0}? => {1}.' },
  ]);
  emit('gen-creativity.txt', 'creativity', creativity);

  const world = await J([
    { type: 'Q515', prop: 'P17', sl: 55, sub: 'Cities', fwd: 'Which country is the city of {0} in? => {1}.' },
    { type: 'Q8502', prop: 'P17', sl: 18, sub: 'Mountains', fwd: 'In which country is {0}? => {1}.', },
    { type: 'Q4022', prop: 'P17', sl: 18, sub: 'Rivers', fwd: 'Through which country does the {0} flow? => {1}.' },
    { type: 'Q23397', prop: 'P17', sl: 18, sub: 'Lakes', fwd: 'In which country is {0}? => {1}.' },
    { type: 'Q23442', prop: 'P17', sl: 18, sub: 'Islands', fwd: 'Which country does the island {0} belong to? => {1}.' },
    { type: 'Q8072', prop: 'P17', sl: 14, sub: 'Volcanoes', fwd: 'In which country is the volcano {0}? => {1}.' },
    { type: 'Q46169', prop: 'P17', sl: 12, sub: 'National parks', fwd: 'In which country is {0} National Park? => {1}.' },
    { type: 'Q570116', prop: 'P17', sl: 25, sub: 'Landmarks', fwd: 'In which country is {0}? => {1}.' },
    { type: 'Q33506', prop: 'P17', sl: 25, sub: 'Museums', fwd: 'In which country is the museum {0}? => {1}.' },
    { type: 'Q3918', prop: 'P17', sl: 40, sub: 'Universities', fwd: 'In which country is {0}? => {1}.' },
    { type: 'Q6256', prop: 'P38', sl: 25, sub: 'Currencies', fwd: 'What currency does {0} use? => {1}.' },
    { type: 'Q6256', prop: 'P37', sl: 25, sub: 'Official languages', fwd: 'What is an official language of {0}? => {1}.' },
    { type: 'Q6256', prop: 'P30', sl: 25, sub: 'Continents', fwd: 'Which continent is {0} on? => {1}.' },
  ]);
  emit('gen-world.txt', 'geography', world);

  const cn = '?i wdt:P1843 ?cn. FILTER(LANG(?cn)="en")';
  const nature = await J([
    { type: 'Q16521', prop: 'P225', kind: 'raw', sl: 30, nameVar: 'cn', sub: 'Species names', fwd: 'What is the scientific (Latin) name of the {0}? => {1}.', extra: cn + ' ?i wdt:P105 wd:Q7432.' },
    { type: 'Q16521', prop: 'P141', sl: 30, nameVar: 'cn', sub: 'Conservation', fwd: 'What is the IUCN conservation status of the {0}? => {1}.', extra: cn },
  ]);
  emit('gen-nature.txt', 'nature', nature);

  const food = await J([
    { type: 'Q746549', prop: 'P495', sl: 12, sub: 'Dishes', fwd: 'Which country is the dish {0} from? => {1}.' },
    { type: 'Q10675206', prop: 'P495', sl: 6, sub: 'Cheese', fwd: 'Which country does {0} cheese come from? => {1}.' },
    { type: 'Q40050', prop: 'P495', sl: 8, sub: 'Drinks', fwd: 'Which country does the drink {0} come from? => {1}.' },
  ]);
  emit('gen-food.txt', 'food', food);

  const tech = await J([
    { type: 'Q9143', prop: 'P287', sl: 8, sub: 'Programming languages', fwd: 'Who designed the programming language {0}? => {1}.' },
    { type: 'Q9143', prop: 'P571', kind: 'year', sl: 8, sub: 'Programming languages', fwd: 'In what year did the programming language {0} first appear? => {1}.' },
    { type: 'Q4830453', prop: 'P112', sl: 30, sub: 'Companies', fwd: 'Who founded {0}? => {1}.' },
    { type: 'Q4830453', prop: 'P571', kind: 'year', sl: 40, sub: 'Companies', fwd: 'In what year was {0} founded? => {1}.' },
    { type: 'Q4830453', prop: 'P159', sl: 40, sub: 'Companies', fwd: 'In which city is {0} headquartered? => {1}.' },
    { type: 'Q9135', prop: 'P178', sl: 8, sub: 'Operating systems', fwd: 'Who develops {0}? => {1}.' },
    { type: 'Q35127', prop: 'P571', kind: 'year', sl: 25, sub: 'Websites', fwd: 'In what year was the website {0} launched? => {1}.' },
  ]);
  emit('gen-tech.txt', 'technology', tech);

  const history = await J([
    { type: 'Q178561', prop: 'P585', kind: 'year', sl: 20, sub: 'Battles', fwd: 'In what year was {0}? => {1}.' },
    { type: 'Q198', prop: 'P580', kind: 'year', sl: 20, sub: 'Wars', fwd: 'In what year did the {0} begin? => {1}.' },
    { type: 'Q131569', prop: 'P585', kind: 'year', sl: 14, sub: 'Treaties', fwd: 'In what year was the {0} signed? => {1}.' },
    { type: 'Q10931', prop: 'P580', kind: 'year', sl: 14, sub: 'Revolutions', fwd: 'In what year did the {0} begin? => {1}.' },
    { type: 'Q48349', prop: 'P571', kind: 'year', sl: 20, sub: 'Empires', fwd: 'When was the {0} established? => {1}.' },
    { type: 'Q7944', prop: 'P585', kind: 'year', sl: 20, sub: 'Earthquakes', fwd: 'In what year was the {0}? => {1}.' },
  ]);
  emit('gen-history.txt', 'history', history);

  const science = await J([{ type: 'Q2537', prop: 'P397', sl: 6, sub: 'Moons', fwd: 'Which body does the moon {0} orbit? => {1}.' }]);
  emit('gen-science.txt', 'science', science);

  // people: three card styles per person
  const p = await people();
  writePeople(p);
}

function writePeople(p) {
  const top = (rows, n) => rows.sort((a, b) => b[2] - a[2]).slice(0, n);
  for (const [topic, x] of Object.entries(p)) {
    pack(`gen-people-${topic}.txt`, topic, [
      { sub: 'Famous people', fwd: 'What is {0} best known as? => {1}.', rows: top(x.famous, 1500) },
      { sub: 'Famous people', fwd: 'Which country is {0} associated with? => {1}.', rows: top(x.country, 1000) },
      { sub: 'Famous people', fwd: 'In what year was {0} born? => {1}.', rows: top(x.born, 1000) },
    ]);
  }
}

// ---------- Elements ----------
async function elements() {
  const { elements: els } = await (await fetch('https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json', { headers: UA })).json();
  const pick = (f) => els.filter(f);
  pack('gen-elements.txt', 'science', [
    { sub: 'Elements', fwd: 'What is the chemical symbol for {0}? => {1}.', rev: 'Which element has the symbol {1}? => {0}.', rows: els.map((e) => [e.name, e.symbol]) },
    { sub: 'Elements', fwd: 'What is the atomic number of {0}? => {1}.', rows: els.map((e) => [e.name, String(e.number)]) },
    { sub: 'Elements', fwd: 'Which element has atomic number {1}? => {0}.', rows: els.map((e) => [e.name, String(e.number)]) },
    { sub: 'Elements', fwd: 'Is {0} a solid, liquid or gas at room temperature? => {1}.', rows: els.filter((e) => e.phase).map((e) => [e.name, e.phase]) },
    { sub: 'Elements', fwd: 'Who is credited with discovering {0}? => {1}.', rows: pick((e) => e.discovered_by).map((e) => [e.name, e.discovered_by]) },
    { sub: 'Elements', fwd: 'Which family of elements does {0} belong to? => {1}.', rows: els.filter((e) => e.category).map((e) => [e.name, e.category.replace(/^unknown, probably /, '')]) },
  ]);
}

// ---------- Open Trivia DB ----------
const dec = (s) => clean(s.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&eacute;/g, 'é').replace(/&ouml;/g, 'ö').replace(/&uuml;/g, 'ü').replace(/&ntilde;/g, 'ñ').replace(/&aacute;/g, 'á').replace(/&ldquo;|&rdquo;/g, '"').replace(/&rsquo;|&lsquo;/g, "'").replace(/&hellip;/g, '…').replace(/&shy;/g, '').replace(/&#\d+;|&[a-z]+;/g, ''));
const OT = { 9: ['trivia', 'General knowledge'], 10: ['entertainment', 'Books'], 11: ['entertainment', 'Movie trivia'], 12: ['music', 'Music trivia'], 13: ['entertainment', 'Musicals and theatre'], 14: ['entertainment', 'TV trivia'], 15: ['gaming', 'Video game trivia'], 16: ['gaming', 'Board games'], 17: ['science', 'Nature trivia'], 18: ['technology', 'Computer trivia'], 19: ['science', 'Maths trivia'], 20: ['history', 'Mythology'], 21: ['sports', 'Sports trivia'], 22: ['geography', 'Geography trivia'], 23: ['history', 'History trivia'], 24: ['history', 'Politics'], 25: ['creativity', 'Art trivia'], 26: ['entertainment', 'Celebrity trivia'], 27: ['nature', 'Animal trivia'], 28: ['technology', 'Vehicles'], 29: ['entertainment', 'Comics'], 30: ['technology', 'Gadgets'], 31: ['entertainment', 'Anime and manga'], 32: ['entertainment', 'Cartoons'] };
async function trivia() {
  const tok = (await (await fetch('https://opentdb.com/api_token.php?command=request', { headers: UA })).json()).token;
  const byTopic = {};
  for (const [cat, [topic, sub]] of Object.entries(OT)) {
    for (const diff of ['easy', 'medium', 'hard']) {
      for (let page = 0; page < 20; page++) {
        let r = null;
        for (let t = 0; t < 4; t++) { // API allows 1 request / 5s; back off on 429 / code 5
          await sleep(5500 + t * 6000);
          r = await fetch(`https://opentdb.com/api.php?amount=50&category=${cat}&difficulty=${diff}&type=multiple&token=${tok}`, { headers: UA }).then((x) => x.json()).catch(() => null);
          if (r && r.response_code !== 5) break;
        }
        if (!r || r.response_code !== 0) break; // 1 = no results, 4 = token exhausted for this query
        for (const q of r.results ?? []) {
          let front = dec(q.question); const back = dec(q.correct_answer);
          // questions like "which of the following" are unanswerable without the options
          if (/following|these|below|above|which one|which is not|which of/i.test(front)) front += ` (${[...q.incorrect_answers, q.correct_answer].map(dec).sort().join(' / ')})`;
          if (!ok(back) || front.length > 300 || / \| |^[@#]/.test(front)) continue;
          (byTopic[`${topic}\t${sub}`] ??= []).push([front, back]);
        }
        console.log(`  trivia ${cat}/${diff}/${page}`);
      }
    }
  }
  const blocks = {};
  for (const [k, rows] of Object.entries(byTopic)) { const [topic, sub] = k.split('\t'); (blocks[topic] ??= []).push({ sub, rows }); }
  for (const [topic, bs] of Object.entries(blocks)) pack(`gen-trivia-${topic}.txt`, topic, bs);
}

const which = process.argv[2] ?? 'all';
if (which === 'people') { const p = await people(); writePeople(p); }
if (which === 'wikidata' || which === 'all') await wikidata();
if (which === 'elements' || which === 'all') await elements();
if (which === 'trivia' || which === 'all') await trivia();
