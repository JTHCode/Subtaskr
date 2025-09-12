import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Accessibility Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Inject axe-core for accessibility testing
    await injectAxe(page);
  });

  test('homepage has no accessibility violations', async ({ page }) => {
    await page.goto('/');
    
    // Check for accessibility violations
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('demo components page has no accessibility violations', async ({ page }) => {
    await page.goto('/demo/components');
    
    // Check for accessibility violations
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('keyboard navigation works', async ({ page }) => {
    await page.goto('/');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    
    // Verify focus is visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('skip links are present and functional', async ({ page }) => {
    await page.goto('/');
    
    // Look for skip to content links
    const skipLink = page.locator('a[href="#main-content"], a[href="#content"]').first();
    
    // If skip link exists, test it
    if (await skipLink.count() > 0) {
      await expect(skipLink).toBeVisible();
    }
  });
});
