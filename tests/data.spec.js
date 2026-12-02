// Inhaltstests: Fragen, Antworten, Texte, Steuer-Aufgaben und Speichercode-Schema (ohne Browser).
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const H = require('./helpers');
const { DATA, ET } = H;

const words = (s) => s.split(/\s+/).filter(Boolean);
const WCH = 'A-Za-zÄÖÜäöüß';
const sachtext = (et) => et.text.absaetze.flat().join(' ');

test('D1 Vier Etappen mit eigenem Code, eigener Textsorte und etwa 45 Minuten Spielzeit', () => {
  expect(ET.length).toBe(4);
  expect(ET.map((e) => e.code)).toEqual(H.PREFIX);
  for (const et of ET) {
    expect(et.textsorte, et.name).toBeTruthy();
    expect(et.leseanforderung, et.name).toBeTruthy();
    expect(et.lehrkraft, et.name).toBeTruthy();
    expect(et.minuten, et.name).toBeGreaterThanOrEqual(8);
    expect(et.minuten, et.name).toBeLessThanOrEqual(12);
  }
  expect(new Set(ET.map((et) => et.text.grafiken[0].art)).size).toBe(4);
  const total = ET.reduce((s, et) => s + et.minuten, 0) + 3;
  expect(total).toBeGreaterThanOrEqual(40);
  expect(total).toBeLessThanOrEqual(50);
});

test('D2 Check-Pool: 6 Fragen, 2 pro Stufe, genau eine richtige Antwort, Fundstellen existieren', () => {
  for (const et of ET) {
    expect(et.check.length, et.name).toBe(6);
    for (const s of [1, 2, 3]) expect(et.check.filter((q) => q.stufe === s).length, et.name + ' Stufe ' + s).toBe(2);
    const ids = new Set();
    const positions = new Set();
    for (const q of et.check) {
      expect(ids.has(q.id), 'doppelte ID ' + q.id).toBe(false);
      ids.add(q.id);
      expect(q.options.length, q.id).toBe(3);
      expect(q.options.filter((o) => o.ok === true).length, q.id + ': genau eine richtige Antwort').toBe(1);
      expect(new Set(q.options.map((o) => o.t)).size, q.id).toBe(3);
      expect(Array.isArray(q.wo) && q.wo.length > 0, q.id + ': Fundstelle').toBe(true);
      for (const w of q.wo) expect(H.woExists(et, w), q.id + ': Fundstelle ' + w).toBe(true);
      positions.add(q.options.findIndex((o) => o.ok));
    }
    expect(positions.size, et.name + ': Position der richtigen Antwort variiert').toBeGreaterThan(1);
  }
});

test('D3 Sachtexte: 3 bis 4 Absätze, 2 bis 4 Sätze pro Absatz, 100 bis 150 Wörter', () => {
  for (const et of ET) {
    const p = et.text.absaetze;
    expect(p.length, et.name).toBeGreaterThanOrEqual(3);
    expect(p.length, et.name).toBeLessThanOrEqual(4);
    for (const s of p) { expect(s.length, et.name).toBeGreaterThanOrEqual(2); expect(s.length, et.name).toBeLessThanOrEqual(4); }
    const n = words(sachtext(et)).length;
    expect(n, et.name + ' Wörter').toBeGreaterThanOrEqual(100);
    expect(n, et.name + ' Wörter').toBeLessThanOrEqual(150);
  }
});

test('D4 Zahlen in richtigen Antworten stehen wirklich an der Fundstelle', () => {
  for (const et of ET) {
    for (const q of et.check) {
      if (q.rechnen) continue;
      const right = q.options.find((o) => o.ok).t;
      const nums = right.match(/\d+/g) || [];
      const text = q.wo.map((w) => H.woTextContent(et, w)).join(' ');
      for (const n of nums) expect(text, q.id + ' Zahl ' + n).toContain(n);
    }
  }
});

test('D5 Wortspeicher: Jedes Wort steht genau so im Text, alle Werkzeuge haben einen Tipp', () => {
  for (const et of ET) {
    expect(et.woerter.length, et.name).toBeGreaterThanOrEqual(4);
    const all = sachtext(et) + ' ' + et.text.grafiken.map((g) => H.grafikRows(g).join(' ') + ' ' + (g.fussnote || '')).join(' ');
    for (const w of et.woerter) {
      const re = new RegExp('(^|[^' + WCH + '])' + w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![' + WCH + '])');
      expect(re.test(all), et.name + ': Wort ' + w.w).toBe(true);
      expect(w.erklaerung.length, w.w).toBeGreaterThan(10);
    }
    for (const k of Object.keys(DATA.werkzeugNamen)) expect(et.werkzeuge[k], et.name + ' Werkzeug ' + k).toBeTruthy();
  }
});

test('D6 Szenen: höchstens 3 nötige Aktionen, große Ziele, Lösung und Tipps vollständig, nichts überlappt', () => {
  for (const et of ET) {
    const st = et.szene;
    expect(st.solution.length, et.name).toBeLessThanOrEqual(3);
    expect(st.hints.length, et.name).toBe(3);
    const ids = st.hotspots.map((x) => x.id);
    for (const hs of st.hotspots) {
      expect(hs.w, hs.id + ' breit genug').toBeGreaterThanOrEqual(15);
      expect(hs.h, hs.id + ' hoch genug').toBeGreaterThanOrEqual(24);
      expect(hs.x + hs.w, hs.id).toBeLessThanOrEqual(100);
      expect(hs.y + hs.h, hs.id).toBeLessThanOrEqual(100);
      expect(hs.look, hs.id).toBeTruthy();
      if (hs.take) expect(st.items[hs.take.item], hs.id).toBeTruthy();
      if (hs.use) for (const k of Object.keys(hs.use)) expect(st.items[k], hs.id + ' benutzt ' + k).toBeTruthy();
      if (hs.talk) expect(st.dialogs[hs.talk], hs.id).toBeTruthy();
    }
    for (let i = 0; i < st.hotspots.length; i++) {
      for (let j = i + 1; j < st.hotspots.length; j++) {
        const a = st.hotspots[i], b = st.hotspots[j];
        const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
        expect(overlap, et.name + ': ' + a.id + ' überlappt ' + b.id).toBe(false);
      }
    }
    for (const a of st.solution) expect(ids, et.name + ' Lösung').toContain(a.h);
  }
});

test('D7 Steuer-Aufgaben: Lösung passt zu Text und Grafik, jede falsche Wahl hat eine Fehlermeldung mit Fundstelle', () => {
  const checkWo = (et, f, label) => {
    expect(f, label).toBeTruthy();
    expect(f.text, label).toBeTruthy();
    for (const w of f.wo) expect(H.woExists(et, w), label + ' ' + w).toBe(true);
  };
  for (const et of ET) {
    const s = et.steuern;
    if (s.art === 'zeitpunkt') {
      const plan = et.text.grafiken.find((g) => g.art === 'zeitplan');
      const zeile = plan.zeilen.find((z) => z.text.includes('Kurs auf den Mond'));
      for (const gr of s.gruppen) {
        expect(gr.optionen).toContain(gr.richtig);
        for (const op of gr.optionen) if (op !== gr.richtig) checkWo(et, gr.fehler[op], gr.id + ' ' + op);
      }
      expect(zeile.zeit).toBe(s.gruppen.find((g) => g.id === 'zeit').richtig);
      expect(zeile.text).toContain(s.gruppen.find((g) => g.id === 'dauer').richtig);
      expect(s.tipps.length).toBe(3);
    } else if (s.art === 'pruefen') {
      const chat = et.text.grafiken.find((g) => g.art === 'chat');
      expect(s.loesung.length).toBe(chat.zeilen.length);
      expect(s.hinweise.length).toBe(chat.zeilen.length);
      for (const k of ['stimmt', 'nicht', 'fehlt']) expect(s.loesung.filter((x) => x === k).length, k).toBe(2);
      s.hinweise.forEach((hw, i) => checkWo(et, hw, 'Hinweis ' + (i + 1)));
      // „Steht nicht im Text“: Zahlen und das wichtigste Wort der Nachricht kommen im Sachtext nicht vor
      const text = sachtext(et);
      chat.zeilen.forEach((z, i) => {
        if (s.loesung[i] !== 'fehlt') return;
        for (const n of z.text.match(/\d+/g) || []) expect(text, 'Nachricht ' + (i + 1)).not.toContain(n);
        const langeWoerter = z.text.replace(/[.,!?]/g, '').split(' ').filter((w) => w.length >= 5 && !['ungefähr', 'Milliarden'].includes(w));
        expect(langeWoerter.some((w) => !text.includes(w)), 'Nachricht ' + (i + 1) + ' enthält ein Wort, das nicht im Text steht').toBe(true);
      });
      expect(s.tipps.length).toBe(3);
    } else if (s.art === 'bahnpunkt') {
      const bahn = et.text.grafiken.find((g) => g.art === 'bahn');
      const passend = bahn.punkte.filter((p) => p.funk === 'nein' && p.abstand === 'am kleinsten');
      expect(passend.map((p) => p.nr)).toEqual([s.punkt]);
      for (const p of bahn.punkte) if (p.nr !== s.punkt) checkWo(et, s.fehlerPunkt[p.nr], 'Punkt ' + p.nr);
      expect(s.dauerOptionen).toContain(s.dauer);
      for (const op of s.dauerOptionen) if (op !== s.dauer) checkWo(et, s.fehlerDauer[op], 'Dauer ' + op);
      expect(s.tippsA.length).toBe(3);
      expect(s.tippsB.length).toBe(3);
    } else if (s.art === 'mondlandung') {
      const g = et.text.grafiken.find((x) => x.art === 'raster');
      const at = (c, r) => g.felder[c + r];
      const cols = g.spalten;
      const nb = (id, diag) => {
        const c = cols.indexOf(id[0]), r = Number(id[1]);
        const d = diag ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : [[-1, 0], [1, 0], [0, -1], [0, 1]];
        return d.map(([dc, dr]) => (cols[c + dc] && at(cols[c + dc], r + dr) ? cols[c + dc] + (r + dr) : null)).filter(Boolean);
      };
      const ids = Object.keys(g.felder);
      expect(ids.length).toBe(25);
      const flachSonne = ids.filter((id) => g.felder[id].gelaende === 'flach' && g.felder[id].licht === 'sonne');
      const gut = flachSonne.filter((id) => nb(id, false).some((n) => g.felder[n].gelaende === 'krater'));
      expect(gut, 'genau ein Planquadrat erfüllt alle Bedingungen').toEqual([s.feld]);
      const schraeg = flachSonne.filter((id) => id !== s.feld && nb(id, true).some((n) => g.felder[n].gelaende === 'krater'));
      expect(schraeg, 'kein anderer sonniger, flacher Platz liegt schräg neben dem Eis').toEqual([]);
      for (const k of ['krater', 'uneben', 'schatten', 'weit']) checkWo(et, s.fehlerFeld[k], 'Feld ' + k);
      for (const id of s.richtigeSysteme) expect(s.systeme.map((x) => x.id)).toContain(id);
      checkWo(et, s.fehlerSysteme, 'Systeme');
      expect(s.tippsA.length).toBe(3);
      expect(s.tippsB.length).toBe(3);
    } else throw new Error('Unbekannte Steuer-Art ' + s.art);
  }
});

test('D8 Keine Gedankenstriche im Fließtext von Spiel, Daten und Anleitungen', () => {
  for (const f of ['index.html', 'data.js', 'README.md', 'FAKTEN.md', 'PLAN.md', 'ENTSCHEIDUNGEN.md']) {
    const file = path.join(__dirname, '..', f);
    if (!fs.existsSync(file)) continue;
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    expect(lines.filter((l) => /[–—]/.test(l)), f + ': Gedankenstriche').toEqual([]);
    const strings = (line) => {
      const out = [];
      let cur = null;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (cur === null) { if (c === "'") cur = ''; }
        else if (c === '\\') { cur += line[i + 1] || ''; i++; }
        else if (c === "'") { out.push(cur); cur = null; }
        else cur += c;
      }
      return out;
    };
    const dashRe = /[A-Za-zäöüÄÖÜß,] - [A-Za-zäöüÄÖÜß]/;
    const spaced = lines.filter((l) => (f.endsWith('.md') ? dashRe.test(l) : strings(l).some((s) => dashRe.test(s))));
    expect(spaced, f + ': Bindestrich als Gedankenstrich').toEqual([]);
  }
});

test('D9 Speichercode-Schema erkennt jeden einzelnen Tippfehler, jede Vertauschung und jeden ausgetauschten Etappennamen', () => {
  const valid = [];
  for (let level = 1; level <= 4; level++) for (let n = 0; n < 24; n++) valid.push(H.makeCode(level, n));
  expect(new Set(valid).size).toBe(96);
  for (const c of valid) {
    expect(c.length).toBeLessThanOrEqual(10);
    const [prefix, suf] = c.split('-');
    expect(suf).not.toMatch(/[01ILOUVSZBGQ]/);
    for (let i = 0; i < 3; i++) for (const ch of H.ALPHA) {
      if (ch === suf[i]) continue;
      expect(H.isValidCode(prefix + '-' + suf.slice(0, i) + ch + suf.slice(i + 1))).toBe(false);
    }
    for (let i = 0; i < 2; i++) {
      if (suf[i] === suf[i + 1]) continue;
      const t = suf.slice(0, i) + suf[i + 1] + suf[i] + suf.slice(i + 2);
      for (const p of H.PREFIX) expect(H.isValidCode(p + '-' + t)).toBe(false);
    }
    for (const p of H.PREFIX) if (p !== prefix) expect(H.isValidCode(p + '-' + suf)).toBe(false);
  }
});

test('D10 Im Spiel erkennt der Lehrkraft-Bereich alle 96 gültigen Codes', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Einmal reicht');
  await H.gotoStart(page);
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('LEHRER');
  await page.getByTestId('teacher-open').click();
  await H.expectScreen(page, 'teacher');
  const res = page.getByTestId('teacher-check-result');
  for (let level = 1; level <= 4; level++) {
    for (let n = 0; n < 24; n++) {
      const code = H.makeCode(level, n);
      await page.getByTestId('teacher-check-input').fill(code);
      await page.getByTestId('teacher-check').click();
      await expect(res).toContainText('Gültiger Speichercode ' + code + '.');
      await expect(res).toHaveAttribute('data-level', String(level));
    }
  }
});
