import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  //Add items to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('4');

  await page.locator('[data-test="shopping-cart-link"]').click();

  //Delete item from cart
  await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
  
  await page.locator('[data-test="continue-shopping"]').click();
});