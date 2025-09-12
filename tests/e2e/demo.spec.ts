import { test, expect } from '@playwright/test';

test.describe('Demo Pages', () => {
  test('homepage loads correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check that the page loads
    await expect(page).toHaveTitle(/Substaskr/);
    
    // Take a screenshot for visual verification
    await page.screenshot({ path: 'screenshots/homepage.png' });
  });

  test('dashboard page is accessible', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Check that we can navigate to dashboard
    // Note: This might require authentication - adjust based on your auth setup
    await expect(page).toHaveURL(/.*dashboard.*/);
  });

  test('demo components page renders', async ({ page }) => {
    await page.goto('/demo/components');
    
    // Check that the demo components page loads
    await expect(page.locator('body')).toBeVisible();
    
    // Take screenshot for component verification
    await page.screenshot({ path: 'screenshots/demo-components.png' });
  });

  test('demo typography page displays correctly', async ({ page }) => {
    await page.goto('/demo/typography');
    
    // Verify typography demo loads
    await expect(page.locator('body')).toBeVisible();
    
    // Take screenshot for typography verification
    await page.screenshot({ path: 'screenshots/demo-typography.png' });
  });

  test('demo tokens page shows design tokens', async ({ page }) => {
    await page.goto('/demo/tokens');
    
    // Verify tokens demo loads
    await expect(page.locator('body')).toBeVisible();
    
    // Take screenshot for tokens verification
    await page.screenshot({ path: 'screenshots/demo-tokens.png' });
  });
});

test.describe('Navigation', () => {
  test('can navigate between demo pages', async ({ page }) => {
    // Start at homepage
    await page.goto('/');
    
    // Navigate to demo pages if navigation exists
    // This test will need to be updated based on your actual navigation structure
    await expect(page.locator('body')).toBeVisible();
  });
});

test.describe('Responsive Design', () => {
  test('homepage works on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
    
    // Take mobile screenshot
    await page.screenshot({ path: 'screenshots/homepage-mobile.png' });
  });

  test('demo components work on tablet', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    await page.goto('/demo/components');
    await expect(page.locator('body')).toBeVisible();
    
    // Take tablet screenshot
    await page.screenshot({ path: 'screenshots/demo-components-tablet.png' });
  });
});
