import { test, expect } from '@playwright/test';

test('quick styling check', async ({ page }) => {
  // Skip the webServer and test against the running dev server
  await page.goto('http://localhost:3000/demo/components');
  
  // Wait for page to load
  await page.waitForTimeout(3000);
  
  // Take a screenshot to see the current state
  await page.screenshot({ 
    path: 'screenshots/current-demo-state.png',
    fullPage: true 
  });
  
  // Check if the page title exists
  const title = await page.locator('h1').first().textContent();
  console.log('Page title:', title);
  
  // Check if buttons are visible
  const buttons = await page.locator('button').count();
  console.log('Number of buttons found:', buttons);
  
  // Check if any styling is applied by looking at computed styles
  const bodyBg = await page.evaluate(() => {
    const computed = window.getComputedStyle(document.body);
    return {
      backgroundColor: computed.backgroundColor,
      color: computed.color,
      fontFamily: computed.fontFamily
    };
  });
  
  console.log('Body styles:', bodyBg);
  
  expect(title).toContain('Components Demo');
});
