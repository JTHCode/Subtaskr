import { test, expect } from '@playwright/test';

test('debug button classes', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  await page.waitForTimeout(3000);
  
  // Find the first button and check its classes
  const firstButton = page.locator('button').first();
  
  if (await firstButton.isVisible()) {
    const buttonInfo = await firstButton.evaluate((el) => {
      return {
        outerHTML: el.outerHTML,
        className: el.className,
        tagName: el.tagName,
        textContent: el.textContent
      };
    });
    
    console.log('Button info:', buttonInfo);
    
    // Check if the button has our custom classes
    const hasCustomClasses = buttonInfo.className.includes('bg-') || 
                             buttonInfo.className.includes('rounded-') ||
                             buttonInfo.className.includes('px-') ||
                             buttonInfo.className.includes('py-');
    
    console.log('Has custom Tailwind classes:', hasCustomClasses);
    
    // Take a screenshot focused on buttons
    await page.screenshot({ 
      path: 'screenshots/button-debug.png',
      clip: { x: 0, y: 0, width: 800, height: 400 }
    });
  }
  
  expect(true).toBe(true); // Always pass, this is just for debugging
});
