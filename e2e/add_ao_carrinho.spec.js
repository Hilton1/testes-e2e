import { test, expect } from '@playwright/test';

test('Adicionar 101 Fotos ao carrinho ignorando upsell', async ({ page }) => {

  await page.goto('https://www.phooto.com.br/produto/fotos/vale-101-fotos-10x15cm-frete-gratis/');

  await page.locator('a.upsell').first().click();

  const modal = page.locator('div.VersaoDesk.main-upsell.animated:visible');

  await expect(modal).toBeVisible({ timeout: 15000 });

  const naoObrigado = page.locator('div.BaixoRight a.LinkOriginal:visible');

  await naoObrigado.click();

  await page.waitForURL(/carrinho-de-compras/, { timeout: 15000 });

  await expect(
    page.getByText(/Vale 101 Fotos/i).first()
  ).toBeVisible({ timeout: 5000 });

});
