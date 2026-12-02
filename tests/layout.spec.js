// Layout in fünf Größen, mit Screenshots zum Ansehen.
const { test, expect } = require('@playwright/test');
const path = require('path');
const H = require('./helpers');
const { ET } = H;

const SIZES = [
  { w: 360, h: 640, phone: true },
  { w: 375, h: 812, phone: true },
  { w: 768, h: 1024, phone: false },
  { w: 1366, h: 768, phone: false },
  { w: 1920, h: 1080, phone: false }
];

// Prüft den sichtbaren Bildschirm: kein seitliches Scrollen, nichts ragt heraus,
// Bedienelemente mindestens 44 px, Lesetext mindestens 18 px.
async function checkLayout(page, label) {
  const problems = await page.evaluate(() => {
    const out = [];
    const vw = document.documentElement.clientWidth;
    const de = document.documentElement;
    if (de.scrollWidth > vw + 1) out.push('seitliches Scrollen: ' + de.scrollWidth + ' > ' + vw);
    const desc = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ' "' + (el.textContent || '').trim().slice(0, 30) + '"';
    const visible = (el) => {
      if (el.closest('#stars, .sr-only, [hidden]')) return false;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    };
    for (const el of document.querySelectorAll('body *')) {
      if (!visible(el)) continue;
      if (el.closest('.scene-art, .view, .mapbox > .svg-wrap')) continue; // Zeichnungen sind im Rahmen beschnitten
      const r = el.getBoundingClientRect();
      if (r.left < -1 || r.right > vw + 1) out.push('ragt heraus: ' + desc(el) + ' (' + Math.round(r.left) + ' bis ' + Math.round(r.right) + ')');
    }
    for (const el of document.querySelectorAll('button, a[href], input, select, textarea, [role="button"]')) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 44 - 0.5) out.push('zu niedrig (' + Math.round(r.height) + ' px): ' + desc(el));
      if (r.width < 44 - 0.5) out.push('zu schmal (' + Math.round(r.width) + ' px): ' + desc(el));
    }
    for (const el of document.querySelectorAll('.para-text, .chat-bub, .legend-list li, .g-table td, .story, .sort-q')) {
      if (!visible(el)) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 17.5) out.push('Lesetext zu klein: ' + fs + ' px in ' + desc(el));
    }
    for (const el of document.querySelectorAll('input')) {
      if (!visible(el)) continue;
      if (parseFloat(getComputedStyle(el).fontSize) < 16) out.push('Eingabefeld unter 16 px');
    }
    return out;
  });
  expect(problems, label).toEqual([]);
}

for (const s of SIZES) {
  test.describe(s.w + 'x' + s.h, () => {
    test.use({ viewport: { width: s.w, height: s.h }, hasTouch: s.phone });

    test('L Layout und Screenshots ' + s.w + 'x' + s.h, async ({ page, browserName }) => {
      test.setTimeout(300000);
      const errors = H.trackErrors(page);
      const dir = path.join(__dirname, 'screenshots', browserName, s.w + 'x' + s.h);
      const shot = async (name) => {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: path.join(dir, name + '.png'), fullPage: true, animations: 'disabled' });
      };
      const newKid = async (level, name) => {
        await page.getByTestId('switch-profile').click();
        await H.resumeWithCode(page, H.makeCode(level, level + 3), name);
      };

      await H.gotoStart(page);
      await checkLayout(page, 'Startseite leer');
      await H.resumeWithCode(page, H.makeCode(1, 4), 'Mia');
      await page.getByTestId('switch-profile').click();
      await H.createProfile(page, 'Maximilian-Alexander');
      await checkLayout(page, 'Flugroute');
      await shot('02-flugroute');
      await page.getByTestId('switch-profile').click();
      await checkLayout(page, 'Profilauswahl');
      await shot('01-profilauswahl');
      await page.getByTestId('profile-item').filter({ hasText: 'Maximilian' }).getByTestId('profile-open').click();

      // Etappe 1 ganz
      const e1 = ET[0];
      await page.getByTestId('etappe-card-1').click();
      await checkLayout(page, 'Ankunft');
      await shot('03-ankunft');
      await H.STEP.ankunft(page, e1);
      await page.getByTestId('hs-funk').click();
      await page.getByTestId('act-talk').click();
      await checkLayout(page, 'Szene mit Gespräch');
      await shot('04-szene');
      await page.getByTestId('dlg-choice').last().click();
      await H.STEP.szene(page, e1);
      await checkLayout(page, 'Lesen Etappe 1');
      await shot('05-lesen-flugplan');
      await page.getByTestId('wort').first().click();
      await checkLayout(page, 'Wort-Fenster');
      await shot('06-wort');
      await page.getByTestId('word-close').click();
      await page.getByTestId('tools-open').click();
      await page.getByTestId('tool-fragen').click();
      await checkLayout(page, 'Werkzeugkasten');
      await shot('07-werkzeuge');
      await page.getByTestId('tools-close').click();
      await H.STEP.lesen(page, e1);
      await page.getByTestId('wahl-zeit-26:45').click();
      await page.getByTestId('wahl-dauer-6 Minuten').click();
      await page.getByTestId('run').click();
      await checkLayout(page, 'Steuern Flugplan');
      await shot('08-steuern-kurs');
      await H.STEER.zeitpunkt(page, e1, e1.steuern);
      await page.getByTestId('next').click();
      await checkLayout(page, 'Folge Mondkurs');
      await shot('09-folge-kurs');
      await H.STEP.folge(page);
      await H.STEP.checkIntro(page);
      await checkLayout(page, 'Check');
      await shot('10-check');
      await H.answerCheck(page, e1, [true, true, false]);
      await checkLayout(page, 'Ergebnis');
      await shot('11-ergebnis');
      await page.getByTestId('to-code').click();
      await checkLayout(page, 'Speichercode');
      await shot('12-speichercode');
      await page.getByTestId('code-written').click();

      // Etappen 2 bis 4: Lesen und Steuern ansehen
      for (const et of ET.slice(1)) {
        const st = et.steuern;
        await page.getByTestId('etappe-card-' + et.nr).click();
        await H.playUntil(page, et, 'lesen');
        await checkLayout(page, 'Lesen ' + et.name);
        await shot('13-lesen-' + et.id);
        await H.STEP.lesen(page, et);
        if (st.art === 'pruefen') {
          for (let i = 0; i < st.loesung.length; i++) await page.getByTestId('urteil-' + (i + 1) + '-' + (i === 1 ? 'stimmt' : st.loesung[i])).click();
          await page.getByTestId('run').click();
        }
        if (st.art === 'bahnpunkt') await page.getByTestId('punkt-' + st.punkt).click();
        if (st.art === 'mondlandung') await page.getByTestId('feld-' + st.feld).click();
        await checkLayout(page, 'Steuern ' + et.name);
        await shot('14-steuern-' + et.id);
        if (st.art === 'bahnpunkt') {
          await page.getByTestId('confirm-punkt').click();
          await page.getByTestId('dauer-' + st.dauer).click();
          await checkLayout(page, 'Bremsdauer');
          await shot('15-bremsdauer');
        }
        if (st.art === 'mondlandung') {
          await page.getByTestId('confirm-feld').click();
          await page.getByTestId('system-triebwerke').click();
          await checkLayout(page, 'Landesysteme');
          await shot('15-landesysteme');
          await page.getByTestId('system-landebeine').click();
          await page.getByTestId('land').click();
          await page.getByTestId('next').click();
          await checkLayout(page, 'Folge Landung');
          await shot('16-folge-landung');
        }
        await page.getByTestId('to-route').click();
        await page.getByTestId('confirm-route').click();
        if (et.nr < 4) await newKid(et.nr, 'Kind' + et.nr);
      }
      // Nicht bestandener Check
      await newKid(1, 'Paul');
      await page.getByTestId('etappe-card-2').click();
      await H.playSteps(page, ET[1]);
      await H.answerCheck(page, ET[1], [false, true, false]);
      await checkLayout(page, 'Nicht bestanden');
      await shot('17-nicht-bestanden');
      await page.getByTestId('logbook-open').click();
      await checkLayout(page, 'Logbuch markiert');
      await shot('18-logbuch-markiert');
      await page.getByTestId('logbook-close').click();
      await page.getByTestId('to-route').click();
      await page.getByTestId('confirm-route').click();

      // Finale und Urkunde
      await newKid(4, 'Charlotte');
      await page.getByTestId('etappe-card-finale').click();
      await checkLayout(page, 'Finale');
      await shot('19-finale');
      await page.getByTestId('to-certificate').click();
      await H.clickOption(page, 'Mond-Pilot/in');
      await checkLayout(page, 'Urkunde');
      await shot('20-urkunde');

      // Lehrkräfte
      await page.getByTestId('cert-route').click();
      await page.getByTestId('switch-profile').click();
      await page.getByTestId('teacher-link').click();
      await page.getByTestId('teacher-code').fill('LEHRER');
      await page.getByTestId('teacher-open').click();
      await page.getByTestId('teacher-check-input').fill(H.makeCode(3, 1));
      await page.getByTestId('teacher-check').click();
      await checkLayout(page, 'Lehrkraft');
      await shot('21-lehrkraft');
      expect(errors).toEqual([]);
    });
  });
}
