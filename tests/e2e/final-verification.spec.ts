import { test, expect } from '@playwright/test';

test('final styling verification', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  await page.waitForTimeout(3000);
  
  // Take a full page screenshot
  await page.screenshot({ 
    path: 'screenshots/final-styled-demo.png',
    fullPage: true 
  });
  
  // Verify button styling
  const buttonStyles = await page.locator('button').first().evaluate((el) => {
    const computed = window.getComputedStyle(el);
    return {
      backgroundColor: computed.backgroundColor,
      borderRadius: computed.borderRadius,
      padding: computed.padding
    };
  });
  
  console.log('✅ Button styles:', buttonStyles);
  
  // Verify badge styling if exists
  const badges = page.locator('[data-slot="badge"]');
  if (await badges.count() > 0) {
    const badgeStyles = await badges.first().evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        backgroundColor: computed.backgroundColor,
        borderRadius: computed.borderRadius,
        padding: computed.padding
      };
    });
    
    console.log('✅ Badge styles:', badgeStyles);
  }
  
  // Check that components have proper styling
  expect(buttonStyles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  expect(buttonStyles.borderRadius).not.toBe('0px');
  expect(buttonStyles.padding).not.toBe('0px');
  
  console.log('🎉 Styling verification PASSED!');
});
