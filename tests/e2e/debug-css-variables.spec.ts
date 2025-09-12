import { test, expect } from '@playwright/test';

test('debug CSS variables', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  await page.waitForTimeout(3000);
  
  // Check if CSS variables are defined
  const cssVariables = await page.evaluate(() => {
    const root = document.documentElement;
    const rootStyles = window.getComputedStyle(root);
    
    // Check key CSS variables
    const variables = {
      '--background': rootStyles.getPropertyValue('--background').trim(),
      '--foreground': rootStyles.getPropertyValue('--foreground').trim(),
      '--accent': rootStyles.getPropertyValue('--accent').trim(),
      '--accent-fg': rootStyles.getPropertyValue('--accent-fg').trim(),
      '--border': rootStyles.getPropertyValue('--border').trim(),
      '--primary': rootStyles.getPropertyValue('--primary').trim(),
      '--color-success-500': rootStyles.getPropertyValue('--color-success-500').trim(),
      '--font-heading': rootStyles.getPropertyValue('--font-heading').trim(),
    };
    
    return variables;
  });
  
  console.log('CSS Variables:', cssVariables);
  
  // Check if Tailwind utilities are working
  const tailwindTest = await page.evaluate(() => {
    // Create a test element with Tailwind classes
    const testDiv = document.createElement('div');
    testDiv.className = 'bg-red-500 p-4 rounded-lg';
    document.body.appendChild(testDiv);
    
    const computed = window.getComputedStyle(testDiv);
    const result = {
      backgroundColor: computed.backgroundColor,
      padding: computed.padding,
      borderRadius: computed.borderRadius
    };
    
    document.body.removeChild(testDiv);
    return result;
  });
  
  console.log('Tailwind test styles:', tailwindTest);
  
  // Check the current theme
  const themeInfo = await page.evaluate(() => {
    return {
      dataTheme: document.documentElement.getAttribute('data-theme'),
      classList: document.documentElement.classList.toString()
    };
  });
  
  console.log('Theme info:', themeInfo);
  
  expect(true).toBe(true); // Always pass, this is for debugging
});
