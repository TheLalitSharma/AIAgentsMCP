import { test, expect } from '@playwright/test';

test('Navigate to login page, sign in, add product to cart, and verify in cart', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Verify page loaded
  await page.waitForLoadState('networkidle');

  // Sign in with credentials
  const usernameInput = page.locator('input#username');
  await usernameInput.fill('rahulshettyacademy');

  const passwordInput = page.locator('input#password');
  await passwordInput.fill('Learning@830$3mK2');

  // Click the sign-in button
  const signInButton = page.locator('input#signInBtn');
  await signInButton.click();

  // Wait for navigation after login
  await page.waitForTimeout(3000);

  // Check that we successfully logged in (not on login page anymore)
  const currentUrl = page.url();
  expect(currentUrl).not.toContain('loginpagePractise');

  console.log('✓ Successfully signed in');

  // Wait for products to load
  await page.waitForTimeout(2000);

  // Find and add the first available product to cart
  const productCards = await page.locator('app-card');
  const cardCount = await productCards.count();
  expect(cardCount).toBeGreaterThan(0);

  // Get the first product card
  const firstProductCard = productCards.first();

  // Get product name for verification
  const productName = await firstProductCard.locator('h4 a').textContent();
  console.log('Adding product to cart:', productName);

  // Click the "Add to Cart" button
  const addToCartButton = firstProductCard.locator('button').first();
  await addToCartButton.click();

  console.log('✓ Product added to cart');

  // Wait for the product to be added
  await page.waitForTimeout(1500);

  // Navigate to checkout/cart
  const cartLink = page.locator('a:has-text("Checkout")').first();
  await cartLink.click();

  // Wait for cart/checkout data to be visible
  await page.waitForSelector('tr', { timeout: 10000 });

  // Verify the product is in the cart
  const cartContent = await page.locator('body').textContent();
  expect(cartContent).toContain((productName || '').trim());

  console.log('✓ Product successfully added to cart and verified');
});