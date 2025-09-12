import { test, expect } from '@playwright/test';

test('basic styling verification', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  
  // Wait for the page to load (shorter timeout)
  await page.waitForTimeout(5000);
  
  // Take a screenshot to see current state
  await page.screenshot({ 
    path: 'screenshots/basic-styling-check.png',
    fullPage: true 
  });
  
  // Check that basic elements are present
  const heading = await page.locator('h1').first().textContent();
  expect(heading).toContain('Components Demo');
  
  // Check if buttons exist
  const buttons = await page.locator('button').count();
  expect(buttons).toBeGreaterThan(0);
  
  // Check basic page styling
  const pageStyles = await page.evaluate(() => {
    const body = document.body;
    const computed = window.getComputedStyle(body);
    return {
      backgroundColor: computed.backgroundColor,
      color: computed.color,
      fontFamily: computed.fontFamily
    };
  });
  
  console.log('Page styles:', pageStyles);
  
  // Check if any button has styling
  const firstButton = page.locator('button').first();
  if (await firstButton.isVisible()) {
    const buttonStyles = await firstButton.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        backgroundColor: computed.backgroundColor,
        color: computed.color,
        borderRadius: computed.borderRadius,
        padding: computed.padding,
        border: computed.border
      };
    });
    
    console.log('Button styles:', buttonStyles);
    
    // Basic checks - button should have some styling
    expect(buttonStyles.padding).not.toBe('0px');
    expect(buttonStyles.borderRadius).not.toBe('0px');
  }
  
  // Check if badges exist and have some basic styling
  const badges = page.locator('[data-slot="badge"]');
  if (await badges.count() > 0) {
    const badgeStyles = await badges.first().evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        backgroundColor: computed.backgroundColor,
        borderRadius: computed.borderRadius,
        padding: computed.padding,
        fontSize: computed.fontSize,
        display: computed.display
      };
    });
    
    console.log('Badge styles:', badgeStyles);
    
    // Badge should have some basic styling
    expect(badgeStyles.borderRadius).not.toBe('0px');
    expect(badgeStyles.padding).not.toBe('0px');
  }
});
