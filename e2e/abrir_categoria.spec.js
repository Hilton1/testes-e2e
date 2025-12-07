import { test, expect } from '@playwright/test';

test('Acessar Fotolivros pela navbar e validar subcategorias', async ({ page }) => {

  await page.goto('https://www.phooto.com.br/', {
    waitUntil: 'domcontentloaded'
  });

  await page.locator('li.nav_header_fotolivros > a').click();

  await page.waitForURL(/\/fotolivros/, { timeout: 15000 });

  const subcats = page.locator('div.product_item_v2 a');
  await expect(subcats.first()).toBeVisible({ timeout: 15000 });

});
