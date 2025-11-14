
// tests/add-to-cart.spec.js
const { test, expect } = require('@playwright/test');

test('login, add product to cart, verify product name, logout', async ({ page }) => {
  // 1. go to demo
  await page.goto('https://www.saucedemo.com/');

  // 2. login with known valid credentials (Sauce Demo)
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. add the first product to cart
  const firstProductSelector = '.inventory_item:first-child .inventory_item_name';
  const firstProductName = await page.textContent(firstProductSelector);
  await page.click('.inventory_item:first-child button'); // Add to cart button

  // 4. open cart and verify product name
  await page.click('#shopping_cart_container');
  const cartProductName = await page.textContent('.cart_item .inventory_item_name');
  expect(cartProductName.trim()).toBe(firstProductName.trim());

  // 5. logout
  await page.click('#react-burger-menu-btn');
  await page.waitForSelector('#logout_sidebar_link');
  await page.click('#logout_sidebar_link');

  // verify we are back at login page
  await expect(page.locator('#login-button')).toBeVisible();
});
