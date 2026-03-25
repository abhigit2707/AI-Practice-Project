const { test } = require('@playwright/test');

test('Debug page selectors', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'networkidle' });
  
  // Sign in
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  
  const submitBtn = page.locator('input[type="submit"]');
  await submitBtn.click();
  await page.waitForNavigation({ waitUntil: 'networkidle' });
  
  console.log('✓ Successfully logged in');
  
  // Wait for products to load
  await page.waitForTimeout(3000);
  
  // Find and click add to cart for iPhone X
  const products = page.locator('[class*="card"]');
  let productCount = await products.count();
  console.log(`Found ${productCount} product cards`);
  
  for (let i = 0; i < productCount; i++) {
    const productCard = products.nth(i);
    const productText = await productCard.textContent();
    
    if (productText && productText.toLowerCase().includes('iphone x')) {
      console.log('Found iPhone X! Adding to cart...');
      const addBtn = productCard.locator('button').first();
      await addBtn.click();
      await page.waitForTimeout(2000);
      break;
    }
  }
  
  // Debug: Log all links on the page
  console.log('\n=== All Links on Page ===');
  const allLinks = page.locator('a');
  const linkCount = await allLinks.count();
  console.log(`Total links: ${linkCount}`);
  
  for (let i = 0; i < linkCount; i++) {
    const link = allLinks.nth(i);
    const href = await link.getAttribute('href');
    const text = await link.textContent();
    console.log(`Link ${i}: Text="${text?.trim()}" | Href="${href}"`);
  }
  
  // Log all buttons
  console.log('\n=== All Buttons on Page ===');
  const allButtons = page.locator('button');
  const btnCount = await allButtons.count();
  console.log(`Total buttons: ${btnCount}`);
  
  for (let i = 0; i < btnCount; i++) {
    const btn = allButtons.nth(i);
    const text = await btn.textContent();
    const disabled = await btn.getAttribute('disabled');
    console.log(`Button ${i}: Text="${text?.trim()}" | Disabled=${disabled}`);
  }
  
  // Find the buynow link
  console.log('\n=== Looking for checkout/cart links ===');
  const buyNowLinks = page.locator('a[href*="buynow"]');
  console.log(`buynow links: ${await buyNowLinks.count()}`);
  
  const productLinks = page.locator('a[href*="products"]');
  console.log(`products links: ${await productLinks.count()}`);
  
  // Try clicking the first link with "buynow"
  if (await buyNowLinks.count() > 0) {
    console.log('✓ Found buynow link, clicking...');
    await buyNowLinks.first().click();
    await page.waitForTimeout(3000);
  } else {
    console.log('✗ No buynow link found');
    console.log('Current URL:', page.url());
    console.log('Page title:', await page.title());
  }
  
  console.log('Debug completed');
});
