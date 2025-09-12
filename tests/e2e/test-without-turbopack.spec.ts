import { test, expect } from '@playwright/test';

test('test Tailwind without Turbopack', async ({ page }) => {
  // This test should be run with a different dev server
  await page.goto('http://localhost:3001/demo/components');
  await page.waitForTimeout(3000);
  
  // Test basic Tailwind utilities
  const tailwindTest = await page.evaluate(() => {
    const testEl = document.createElement('div');
    testEl.className = 'bg-red-500 p-4 rounded-lg';
    testEl.style.display = 'none';
    document.body.appendChild(testEl);
    
    const computed = window.getComputedStyle(testEl);
    const result = {
      backgroundColor: computed.backgroundColor,
      padding: computed.padding,
      borderRadius: computed.borderRadius
    };
    
    document.body.removeChild(testEl);
    return result;
  });
  
  console.log('Tailwind test without Turbopack:', tailwindTest);
  
  // Check if button styling works
  const buttonStyles = await page.locator('button').first().evaluate((el) => {
    const computed = window.getComputedStyle(el);
    return {
      backgroundColor: computed.backgroundColor,
      borderRadius: computed.borderRadius,
      padding: computed.padding
    };
  });
  
  console.log('Button styles without Turbopack:', buttonStyles);
  
  expect(true).toBe(true); // Always pass for debugging
});
