import { test, expect } from '@playwright/test';

test('Fluxo completo até Vale Fotolivro Revista 13x14cm', async ({ page }) => {

  await page.goto('https://www.phooto.com.br/fotolivros/', {
    waitUntil: 'domcontentloaded'
  });

  const tipoRevista = page.locator('div.product_item_v2 a').first();
  await tipoRevista.click();

  await page.waitForURL(/fotolivros\/revista/, { timeout: 15000 });

  const formato = page.locator('div.product_image a').first();
  await formato.click();

  await page.waitForURL(/13x14/, { timeout: 15000 });

  await expect(
    page.locator('h1[itemprop="name"]')
  ).toBeVisible({ timeout: 20000 });

});
