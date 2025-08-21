/*script para remover solicitações pendentes*/

const puppeteer = require('puppeteer');
const path = require('path');

// urls dos perfis com solicitações que serao canceladas
const urls = [


];

//dados de acesso ao perfil, usuario e senha
const username = '';
const password = '';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  // Login
  await page.goto('https://www.instagram.com/accounts/login/', { waitUntil: 'networkidle2' });
  await page.waitForSelector('input[name="username"]');
  await page.type('input[name="username"]', username, { delay: 50 });
  await page.type('input[name="password"]', password, { delay: 50 });
  await page.click('button[type="submit"]');
  await page.waitForNavigation({ waitUntil: 'networkidle2' });

  for (const url of urls) {
    const userSlug = url.split('/').filter(Boolean).pop();
    console.log(`\n🔗 Acessando: ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    try {
      // Aguarda o botão "Solicitado" e clica
      await page.waitForSelector('button', { timeout: 7000 });
      const buttons = await page.$$('button');
      let solicitadoButton = null;
      for (const btn of buttons) {
        const text = await page.evaluate(el => el.textContent.trim(), btn);
        if (text === 'Solicitado') {
          solicitadoButton = btn;
          break;
        }
      }

      if (!solicitadoButton) throw new Error('Botão "Solicitado" não encontrado');
      await solicitadoButton.click();
      console.log("🔘 Clicou em 'Solicitado'");

      await delay(1000);

      // Aguarda o botão "Deixar de seguir" no modal
      await page.waitForSelector('div[role="dialog"] button', { timeout: 7000 });
      const modalButtons = await page.$$('div[role="dialog"] button');
      let deixarSeguirBtn = null;
      for (const btn of modalButtons) {
        const text = await page.evaluate(el => el.textContent.trim(), btn);
        if (text === 'Deixar de seguir') {
          deixarSeguirBtn = btn;
          break;
        }
      }

      if (!deixarSeguirBtn) throw new Error('Botão "Deixar de seguir" não encontrado');
      await deixarSeguirBtn.click();
      console.log("❌ Clicou em 'Deixar de seguir'");

      await delay(1500);
    } catch (err) {
      console.warn(`⚠️ Erro ao processar ${url}: ${err.message}`);
      const screenshotPath = path.join(__dirname, `erro-${userSlug}.png`);
      await page.screenshot({ path: screenshotPath });
      console.log(`📸 Screenshot salva em: ${screenshotPath}`);
    }

    await delay(2500);
  }

  console.log('\n🏁 Finalizado!');
  await browser.close();
})();
