import { test, expect } from '@playwright/test';

test('debug CSS loading', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  await page.waitForTimeout(3000);
  
  // Check what stylesheets are loaded
  const stylesheets = await page.evaluate(() => {
    const sheets = Array.from(document.styleSheets);
    return sheets.map(sheet => {
      try {
        return {
          href: sheet.href,
          rules: sheet.cssRules ? sheet.cssRules.length : 'blocked',
          disabled: sheet.disabled
        };
      } catch (e) {
        return {
          href: sheet.href || 'inline',
          rules: 'access denied',
          disabled: sheet.disabled
        };
      }
    });
  });
  
  console.log('Loaded stylesheets:', stylesheets);
  
  // Check if specific Tailwind classes exist in the DOM
  const tailwindClassesExist = await page.evaluate(() => {
    // Check if any element has common Tailwind classes
    const elements = document.querySelectorAll('[class*="bg-"], [class*="text-"], [class*="p-"], [class*="rounded-"]');
    return {
      elementsWithTailwindClasses: elements.length,
      firstFewClasses: Array.from(elements).slice(0, 3).map(el => el.className)
    };
  });
  
  console.log('Tailwind classes in DOM:', tailwindClassesExist);
  
  // Try to find if bg-red-500 class would work
  const redBgTest = await page.evaluate(() => {
    const testEl = document.createElement('div');
    testEl.className = 'bg-red-500';
    testEl.style.display = 'none';
    document.body.appendChild(testEl);
    
    const computed = window.getComputedStyle(testEl);
    const result = computed.backgroundColor;
    
    document.body.removeChild(testEl);
    return result;
  });
  
  console.log('bg-red-500 test result:', redBgTest);
  
  // Check if our custom accent color works
  const accentTest = await page.evaluate(() => {
    const testEl = document.createElement('div');
    testEl.className = 'bg-accent';
    testEl.style.display = 'none';
    document.body.appendChild(testEl);
    
    const computed = window.getComputedStyle(testEl);
    const result = computed.backgroundColor;
    
    document.body.removeChild(testEl);
    return result;
  });
  
  console.log('bg-accent test result:', accentTest);
  
  expect(true).toBe(true); // Always pass, this is for debugging
});
