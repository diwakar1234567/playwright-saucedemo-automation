const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');

test('SauceDemo End-to-End Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Login
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  // Verify Products page
  await expect(productsPage.title).toBeVisible();
  await expect(page).toHaveURL(/inventory/);

  // Add product & open cart
  await productsPage.addProductToCart();
  await productsPage.openCart();

  // Verify cart
  await expect(cartPage.cartItem).toContainText('Sauce Labs Backpack');

  // Logout
  await productsPage.logout();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
