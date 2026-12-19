// Capturas reales de la app (modo pruebas, datos inventados del Club Montaña Ejemplo).
// 1) Arranca la app en modo pruebas, desde su carpeta:
//      node node_modules/vite/bin/vite.js --mode e2e --port 5180 --strictPort
// 2) node tools/capturas-app.cjs "<carpeta de APP-Clubes>" <carpeta-salida> [socio|club]
// 3) Copia a assets/app/ las que uses en la web.
const path = require('path');
const fs = require('fs');
const [appDir, outDir, only] = process.argv.slice(2);
const { chromium } = require(path.join(appDir, 'node_modules', '@playwright', 'test'));
const BASE = 'http://localhost:5180';
fs.mkdirSync(outDir, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function enter(page, who) {
  page.on('dialog', (d) => d.accept().catch(() => {}));
  await page.goto(BASE + '/#/login');
  await page.getByText('Cargar datos de prueba', { exact: false }).click();
  // Modal de confirmación de la app
  await page.locator('button', { hasText: /^(Eliminar|Confirmar|Aceptar|Cargar)$/ }).last().click();
  await wait(4000);
  await page.goto(BASE + '/#/login');
  await page.getByText('Generar año fiscal 2025', { exact: false }).click();
  await page.locator('button', { hasText: /^Generar 2025$/ }).last().click();
  await wait(18000);
  await page.goto(BASE + '/#/login');
  await page.getByText(who, { exact: true }).first().click();
  await wait(2000);
}

async function firstLink(page, prefix) {
  return page.evaluate((p) => {
    const a = [...document.querySelectorAll('a[href]')].map((x) => x.getAttribute('href')).find((h) => h.startsWith(p));
    return a || null;
  }, prefix);
}

async function shoot(page, name, route, opts = {}) {
  try {
    if (route) await page.goto(BASE + '/' + route);
    await wait(opts.wait || 1500);
    const file = path.join(outDir, name + '.jpg');
    await page.screenshot({ path: file, fullPage: false, type: 'jpeg', quality: 82 });
    console.log('ok', name, await page.url());
  } catch (e) {
    console.log('FALLO', name, e.message.split('\n')[0]);
  }
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });

  if (!only || only === 'socio') {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await enter(page, 'Álex Moya');
    await shoot(page, 'socio-inicio', '#/');
    await shoot(page, 'socio-avisos', '#/community');
    await shoot(page, 'socio-material', '#/material');
    await shoot(page, 'socio-actividades', '#/activities');
    await page.goto(BASE + '/#/activities'); await wait(1500);
    const act = await firstLink(page, '#/activity/');
    if (act) await shoot(page, 'socio-actividad', act);
    await shoot(page, 'socio-tienda', '#/merch');
    await page.goto(BASE + '/#/my-card'); await wait(1500);
    await page.evaluate(() => { for (const e of document.querySelectorAll('*')) { if (e.children.length === 0 && /Primera versión del carnet/.test(e.textContent)) e.style.visibility = 'hidden'; } });
    await shoot(page, 'socio-carnet', null, { wait: 300 });
    await shoot(page, 'socio-recibos', '#/receipts');
    await shoot(page, 'socio-carpeta', '#/club-docs');
    await shoot(page, 'socio-hitos', '#/badges');
    await shoot(page, 'socio-escuela', '#/school/passport');
    await shoot(page, 'socio-perfil', '#/profile');
    await ctx.close();
  }

  if (!only || only === 'club') {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 760 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto(BASE + '/?crm=1');
    await enter(page, 'Ana García');
    await page.goto(BASE + '/?crm=1#/'); await wait(1500);
    await shoot(page, 'club-inicio', null);
    await shoot(page, 'club-socios', '?crm=1#/members');
    await shoot(page, 'club-material', '?crm=1#/material/manage/all');
    await shoot(page, 'club-actividades', '?crm=1#/activities');
    await shoot(page, 'club-escuela', '?crm=1#/school/manage');
    await shoot(page, 'club-comunicacion', '?crm=1#/community/announcements');
    await shoot(page, 'club-merch', '?crm=1#/merch/orders');
    await shoot(page, 'club-contabilidad', '?crm=1#/billing');
    await shoot(page, 'club-recibos', '?crm=1#/billing/receipts');
    await shoot(page, 'club-estadisticas', '?crm=1#/stats/panel');
    await shoot(page, 'club-ajustes', '?crm=1#/settings');
    await ctx.close();
  }

  await browser.close();
})();
