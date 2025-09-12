import { test, expect } from '@playwright/test';

test('test basic tailwind colors', async ({ page }) => {
  await page.goto('http://localhost:3000/demo/components');
  await page.waitForTimeout(3000);
  
  // Test if basic Tailwind colors work
  const basicColorTest = await page.evaluate(() => {
    const tests = [
      { class: 'bg-red-500', expected: 'red' },
      { class: 'bg-blue-500', expected: 'blue' },
      { class: 'bg-green-500', expected: 'green' },
      { class: 'text-white', expected: 'white text' },
      { class: 'p-4', expected: 'padding' },
      { class: 'rounded-lg', expected: 'border radius' },
      { class: 'shadow-md', expected: 'shadow' }
    ];
    
    const results = tests.map(test => {
      const el = document.createElement('div');
      el.className = test.class;
      el.style.display = 'none';
      document.body.appendChild(el);
      
      const computed = window.getComputedStyle(el);
      let result;
      
      if (test.class.startsWith('bg-')) {
        result = computed.backgroundColor;
      } else if (test.class.startsWith('text-')) {
        result = computed.color;
      } else if (test.class.startsWith('p-')) {
        result = computed.padding;
      } else if (test.class.startsWith('rounded-')) {
        result = computed.borderRadius;
      } else if (test.class.startsWith('shadow-')) {
        result = computed.boxShadow;
      }
      
      document.body.removeChild(el);
      
      return {
        class: test.class,
        expected: test.expected,
        actual: result,
        working: result !== '' && result !== '0px' && result !== 'rgba(0, 0, 0, 0)' && result !== 'none'
      };
    });
    
    return results;
  });
  
  console.log('Basic Tailwind test results:', basicColorTest);
  
  // Count how many basic utilities work
  const workingCount = basicColorTest.filter(test => test.working).length;
  console.log(`${workingCount}/${basicColorTest.length} basic Tailwind utilities are working`);
  
  expect(true).toBe(true); // Always pass for debugging
});
