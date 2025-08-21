/* script para remover seguidores que nao seguem de volta */

const puppeteer = require('puppeteer');
const path = require('path');

//urls dos perfis que serao removidos
const urls = [



];

//dados de acessoa o perfil, usuario e senha
const instagramUsername = '';
const instagramPassword = '';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: ['--start-maximized']
  });

  const page = await browser.newPage();

  console.log('🔐 Fazendo login...');
  await page.goto('https://www.instagram.com/accounts/login/', { waitUntil: 'networkidle2' });

  await page.waitForSelector('input[name="username"]');
  await page.type('input[name="username"]', instagramUsername, { delay: 50 });
  await page.type('input[name="password"]', instagramPassword, { delay: 50 });
  await page.click('button[type="submit"]');
  await page.waitForNavigation({ waitUntil: 'networkidle2' });
  console.log('✅ Login realizado com sucesso!');

  for (const url of urls) {
    const userSlug = url.split('/').filter(Boolean).pop();
    console.log(`\n🔗 Acessando: ${url}`);
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await delay(3000);

      // Localiza o botão "Seguindo" e clica
      await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const seguirBtn = buttons.find(btn => btn.innerText.trim() === 'Seguindo');
        if (seguirBtn) seguirBtn.click();
      });
      console.log("🔘 Clicou em 'Seguindo'");
      await delay(1500);

      // Localiza o botão "Deixar de seguir" (div com role=button que contém esse texto)
      const deixarSeguirDiv = await page.evaluateHandle(() => {
        const divs = Array.from(document.querySelectorAll('div[role="button"]'));
        return divs.find(div => div.innerText.trim().includes('Deixar de seguir'));
      });

      if (deixarSeguirDiv) {
        await deixarSeguirDiv.click();
        console.log("❌ Clicou em 'Deixar de seguir'");
      } else {
        throw new Error('Botão "Deixar de seguir" não encontrado');
      }

    } catch (err) {
      console.warn(`⚠️ Erro ao processar ${url}: ${err.message}`);
      const screenshotPath = path.join(__dirname, `erro-${userSlug}.png`);
      await page.screenshot({ path: screenshotPath });
      console.log(`📸 Screenshot salva: ${screenshotPath}`);
    }

    await delay(3000);
  }

  console.log('\n🏁 Finalizado!');
  await browser.close();
})();
