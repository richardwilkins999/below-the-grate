const { chromium } = require('playwright');
const OUT = require('path').join(__dirname, 'shots');
const URL = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(URL);
  await page.waitForTimeout(800);
  await page.screenshot({ path: OUT + '/00-title.png' });
  const t0 = Date.now();
  await page.evaluate(() => {
    const G = __btg; const errs = [];
    const S = () => G.S;
    const chk = (c, m) => { if (!c) errs.push(m + ' | last: ' + G.LOG.slice(-2).join(' / ')); };
    const go = (x, y, m) => chk(G.walk(x, y), 'walk ' + (m || '') + ' ' + x + ',' + y);
    const take = id => { const it = S().items[id]; go(it.x | 0, it.y | 0, id); G.face(it.x, it.y); G.use(); chk(S().items[id].loc === 'inv' || (id === 'bird' && S().items.bird.loc === 'cage'), 'take ' + id); };
    const useAt = (x, y, fx, fy, m) => { go(x, y, m); G.face(fx, fy); G.use(); };
    const dep = (...ids) => ids.forEach(id => { G.drop(id); chk(G.deposited(id), 'deposit ' + id); });
    const reg = () => G.regAt(S().p.x, S().p.y);
    window.H = { G, errs, S, chk, go, take, useAt, dep, reg };
  });
  const step = async (name, fn, shot) => {
    await page.evaluate(fn);
    if (shot) { await page.waitForTimeout(120); await page.screenshot({ path: `${OUT}/${shot}.png` }); }
    const e = await page.evaluate(() => H.errs.splice(0));
    console.log((e.length ? 'FAIL ' : 'ok   ') + name + (e.length ? '\n   ' + e.join('\n   ') : '') + '  score=' + await page.evaluate(() => H.G.score()));
  };
  await step('start', () => { H.G.start(); }, '01-road');
  await step('building kit', () => { const { take, G, chk, S } = H; ['keys', 'lamp', 'food', 'bottle'].forEach(take); G.say('lamp on'); chk(S().lampOn, 'lamp on'); H.G.face(12.5, 9); }, '02-building');
  await step('grate', () => { const { useAt, chk, S } = H; useAt(13, 25, 13.5, 26.5, 'grate'); chk(S().F.grate, 'grate open'); });
  await step('cage + bird + rod', () => { const { take, S, chk, G } = H; take('cage'); take('bird'); chk(S().F.bird === 'cage', 'bird caged'); take('rod'); G.face(27.5, 28); }, '03-debris-xyzzy');
  await step('bird chamber view', () => { H.go(38, 31); H.G.face(42, 31); }, '04-bird-chamber');
  await step('hall of mists', () => { const { go, S, chk } = H; go(46, 38); chk(S().F.dwarfMet, 'dwarf met'); chk(S().items.axe.loc === 'floor', 'axe dropped'); H.G.face(40, 39); }, '05-mists');
  await step('fissure', () => { const { useAt, S, chk } = H; useAt(34, 39, 33.5, 39.5, 'fissure'); chk(S().F.bridge, 'bridge'); }, '06-bridge');
  await step('diamonds, drop rod, nugget', () => { const { take, G } = H; take('diamonds'); G.drop('rod'); take('nugget'); });
  await step('steps block nugget', () => { const { G, chk } = H; chk(G.blockAt(46, 36) === 'The dome is unclimbable.', 'steps blocked'); });
  await step('snake', () => { const { go, G, S, chk } = H; go(51, 53); G.face(51.5, 55.5); }, '07-snake');
  await step('release bird', () => { const { G, S, chk } = H; G.use(); chk(S().F.snake, 'snake gone'); G.drop('cage'); H.take('coins'); });
  await step('plugh deposit 1', () => { const { go, G, reg, chk, dep } = H; go(59, 43); G.say('plugh'); chk(reg() === 'building', 'plugh to building'); dep('diamonds', 'nugget', 'coins'); });
  await step('silver + jewelry', () => { const { G, take, go, dep, reg, chk } = H; G.say('plugh'); chk(reg() === 'y2', 'plugh y2'); take('silver'); take('jewelry'); go(59, 43); G.say('plugh'); dep('silver', 'jewelry'); });
  await step('beanstalk', () => { const { G, useAt, S, chk } = H; G.say('plugh'); G.sel('bottle'); useAt(67, 60, 67.5, 61.5, 'plant'); chk(S().F.plant === 1, 'plant 1'); useAt(72, 53, 72.5, 52.5, 'basin'); chk(S().bottle === 'water', 'refill'); G.sel('bottle'); useAt(67, 60, 67.5, 61.5, 'plant'); chk(S().F.plant === 2, 'plant 2'); useAt(77, 58, 77.5, 59.5, 'oil'); chk(S().bottle === 'oil', 'oil'); H.go(67, 59); H.G.face(67.5, 62); }, '08-beanstalk');
  await step('giant room, door, trident', () => { const { take, useAt, S, chk } = H; take('eggs'); H.G.face(61, 69.5); }, '09-giant-fee');
  await step('door + trident + pearl', () => { const { take, useAt, S, chk, go, G, dep } = H; useAt(77, 70, 78.5, 70.5, 'door'); chk(S().F.door, 'door open'); take('trident'); useAt(87, 53, 88.5, 53.5, 'clam'); chk(S().F.clam, 'clam'); take('pearl'); go(59, 43); G.say('plugh'); dep('trident', 'pearl'); });
  await step('troll pay eggs', () => { const { G, go, S, chk } = H; G.say('plugh'); go(60, 26); G.face(60.5, 24.5); }, '10-troll');
  await step('troll pay', () => { const { G, go, S, chk } = H; go(60, 25); G.sel('eggs'); G.face(60.5, 24.5); G.use(); chk(S().F.trollPaid && S().items.eggs.loc === 'troll', 'paid'); go(60, 18); chk(!S().F.trollPaid, 'troll back'); });
  await step('spices, bear', () => { const { G, go, S, chk, take } = H; take('spices'); go(74, 17); G.face(75.5, 16.5); }, '11-bear');
  await step('feed+unlock', () => { const { G, S, chk, take } = H; G.use(); chk(S().F.bearFed, 'fed'); G.use(); chk(S().F.chainOpen && S().F.bearFree, 'unlocked'); take('chain'); });
  await step('bear scares troll', () => { const { G, go, S, chk } = H; G.tick(3); go(60, 23); G.tick(8); chk(S().F.trollGone, 'troll gone; bear at ' + JSON.stringify(S().bear)); });
  await step('fee fie + deposit', () => { const { G, go, S, chk, dep } = H; go(59, 43); G.say('fee fie foe foo'); chk(S().items.eggs.loc === 'floor', 'eggs back'); G.say('plugh'); dep('spices', 'chain'); });
  await step('vase + pillow', () => { const { G, go, take, dep, chk, S } = H; G.say('plugh'); take('pillow'); take('vase'); go(59, 43); G.say('plugh'); G.drop('pillow'); dep('vase'); });
  await step('emerald squeeze', () => { const { G, go, take, chk, S } = H; G.say('plugh'); go(83, 30); ['keys', 'bottle', 'lamp'].forEach(id => G.drop(id)); chk(S().inv.length === 0, 'empty-handed'); take('emerald'); go(83, 30); G.say('take lamp'); chk(S().inv.includes('lamp'),'lamp back'); });
  await step('plover + pyramid', () => { const { G, go, take, chk, reg } = H; go(59, 43); G.say('plover'); chk(reg() === 'plover', 'plover tele'); H.G.face(88.5, 31.5); }, '12-plover');
  await step('pyramid', () => { const { G, go, take, chk, reg, dep } = H; take('pyramid'); go(86, 30); G.say('plover'); G.say('plugh'); dep('emerald', 'pyramid'); });
  await step('dragon', () => { const { G, go, S, chk } = H; G.say('plugh'); go(32, 55); G.face(31.5, 55.5); }, '13-dragon');
  await step('kill dragon', () => { const { G, go, S, chk, take, dep } = H; G.use(); chk(H.G.mode() === 'ask', 'asked'); G.answer(true); chk(S().F.dragon, 'dragon dead'); take('rug'); go(59, 43); G.say('plugh'); dep('rug'); });
  await step('maze chest', () => { const { G, go, S, chk, take, dep, reg } = H; G.say('xyzzy'); chk(reg() === 'debris', 'xyzzy'); go(G.LAIR.x, G.LAIR.y, 'lair'); G.face(G.LAIR.x + .5, G.LAIR.y + .5); }, '14-maze');
  await step('chest home', () => { const { G, go, S, chk, take, dep, reg } = H; take('chest'); go(27, 31); G.say('xyzzy'); dep('chest'); });
  await step('eggs home -> win', () => { const { G, go, S, chk, take, dep } = H; G.say('plugh'); take('eggs'); go(59, 43); G.say('plugh'); dep('eggs'); chk(G.mode() === 'end', 'end screen: ' + G.mode()); }, '15-win');
  await page.evaluate(() => { H.G.setTest(true) });
  console.log('final score', await page.evaluate(() => H.G.score()), 'walkthrough ms', Date.now() - t0);

  // combat & automap session
  await step('combat session', () => { const { G, S, take, go, chk } = H; G.start(); G.setTest(false); ['lamp', 'keys'].forEach(take); G.say('lamp on'); H.useAt(13, 25, 13.5, 26.5); go(46, 38); take('axe'); go(48, 40); for (let i = 0; i < 3; i++)G.spawnDwarf(); chk(G.dwarves() > 0, 'dwarves spawned'); G.tick(1); });
  await page.waitForTimeout(100); await page.screenshot({ path: OUT + '/16-dwarves.png' });
  await page.evaluate(() => { H.G.tick(20) });
  await page.evaluate(() => { if(!H.S().dead) H.G.die('test death'); });
  console.log('after 20s with dwarves: hp', await page.evaluate(() => H.S().p.hp), 'dwarves', await page.evaluate(() => H.G.dwarves()), 'dead', await page.evaluate(() => H.S().dead), 'mode', await page.evaluate(() => H.G.mode()));
  await page.waitForTimeout(900); console.log('mode at death', await page.evaluate(() => H.G.mode())); await page.evaluate(() => { if (H.G.mode() === 'ask') H.G.answer(true); });
  console.log('mode after reincarnation answer', await page.evaluate(() => H.G.mode()), 'region', await page.evaluate(() => H.reg()), 'deaths', await page.evaluate(() => H.S().deaths));
  await page.keyboard.press('KeyM'); await page.waitForTimeout(150); await page.screenshot({ path: OUT + '/17-automap.png' }); await page.keyboard.press('KeyM');
  // frame-time check
  const fps = await page.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(); const f = () => { if (++n < 60) requestAnimationFrame(f); else r(60000 / (performance.now() - t)); }; requestAnimationFrame(f); }));
  console.log('fps (headless, software)', fps.toFixed(1));
  // mobile layout
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  m.on('pageerror', e => errors.push('mobile pageerror: ' + e.message));
  await m.goto(URL); await m.waitForTimeout(500);
  await m.screenshot({ path: OUT + '/18-mobile-title.png' });
  await m.tap('#bNew'); await m.waitForTimeout(400); await m.screenshot({ path: OUT + '/19-mobile-play.png' });
  console.log('mobile scrollWidth', await m.evaluate(() => document.documentElement.scrollWidth));
  console.log('ERRORS', errors);
  await browser.close();
})();
