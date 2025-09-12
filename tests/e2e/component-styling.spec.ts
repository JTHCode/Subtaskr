import { test, expect } from '@playwright/test';

test.describe('Component Styling Verification', () => {
  test('demo components page has proper styling', async ({ page }) => {
    await page.goto('/demo/components');
    
    // Wait for the page to load completely
    await page.waitForLoadState('networkidle');
    
    // Check that the main heading is styled (should have font-heading class applied)
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();
    
    // Check that buttons have proper styling by looking for background colors
    const primaryButton = page.locator('button', { hasText: 'Primary Button' });
    if (await primaryButton.isVisible()) {
      const buttonStyles = await primaryButton.evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          color: computed.color,
          borderRadius: computed.borderRadius,
          padding: computed.padding
        };
      });
      
      // Check that the button has some background color (not transparent/white)
      expect(buttonStyles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
      expect(buttonStyles.backgroundColor).not.toBe('rgb(255, 255, 255)');
    }
    
    // Check that cards have proper styling
    const cards = page.locator('[data-slot="card"]');
    if (await cards.count() > 0) {
      const cardStyles = await cards.first().evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          borderRadius: computed.borderRadius,
          boxShadow: computed.boxShadow,
          border: computed.border
        };
      });
      
      // Cards should have some styling
      expect(cardStyles.borderRadius).not.toBe('0px');
      expect(cardStyles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    }
    
    // Check that the page background is styled
    const bodyStyles = await page.evaluate(() => {
      const computed = window.getComputedStyle(document.body);
      return {
        backgroundColor: computed.backgroundColor,
        fontFamily: computed.fontFamily,
        color: computed.color
      };
    });
    
    // Body should have proper background and typography
    expect(bodyStyles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(bodyStyles.fontFamily).toContain('Inter');
    
    // Take a screenshot for visual verification
    await page.screenshot({ 
      path: 'screenshots/styled-demo-components.png',
      fullPage: true 
    });
  });

  test('buttons have proper hover states', async ({ page }) => {
    await page.goto('/demo/components');
    await page.waitForLoadState('networkidle');
    
    const primaryButton = page.locator('button', { hasText: 'Primary Button' });
    if (await primaryButton.isVisible()) {
      // Get initial styles
      const initialStyles = await primaryButton.evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          transform: computed.transform
        };
      });
      
      // Hover over the button
      await primaryButton.hover();
      
      // Take screenshot of hover state
      await page.screenshot({ 
        path: 'screenshots/button-hover-state.png',
        clip: { x: 0, y: 0, width: 800, height: 400 }
      });
      
      // Check that hover state changes something (color or transform)
      const hoverStyles = await primaryButton.evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          transform: computed.transform
        };
      });
      
      // At least one property should change on hover
      const hasHoverEffect = 
        initialStyles.backgroundColor !== hoverStyles.backgroundColor ||
        initialStyles.transform !== hoverStyles.transform;
      
      expect(hasHoverEffect).toBe(true);
    }
  });

  test('theme switching works', async ({ page }) => {
    await page.goto('/demo/components');
    await page.waitForLoadState('networkidle');
    
    // Get initial theme
    const initialTheme = await page.evaluate(() => {
      return document.documentElement.getAttribute('data-theme');
    });
    
    // Look for theme switching buttons
    const lightButton = page.locator('button', { hasText: 'Light' });
    const darkButton = page.locator('button', { hasText: 'Dark' });
    
    if (await lightButton.isVisible() && await darkButton.isVisible()) {
      // Switch to dark theme
      await darkButton.click();
      await page.waitForTimeout(500); // Wait for theme transition
      
      const darkTheme = await page.evaluate(() => {
        return document.documentElement.getAttribute('data-theme');
      });
      
      expect(darkTheme).toBe('dark');
      
      // Take screenshot of dark theme
      await page.screenshot({ 
        path: 'screenshots/dark-theme-demo.png',
        fullPage: true 
      });
      
      // Switch to light theme
      await lightButton.click();
      await page.waitForTimeout(500);
      
      const lightTheme = await page.evaluate(() => {
        return document.documentElement.getAttribute('data-theme');
      });
      
      expect(lightTheme).toBe('light');
      
      // Take screenshot of light theme
      await page.screenshot({ 
        path: 'screenshots/light-theme-demo.png',
        fullPage: true 
      });
    }
  });

  test('form elements are properly styled', async ({ page }) => {
    await page.goto('/demo/components');
    await page.waitForLoadState('networkidle');
    
    // Check input styling
    const textInputs = page.locator('input[type="text"]');
    if (await textInputs.count() > 0) {
      const inputStyles = await textInputs.first().evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          border: computed.border,
          borderRadius: computed.borderRadius,
          padding: computed.padding,
          fontSize: computed.fontSize
        };
      });
      
      // Inputs should have proper styling
      expect(inputStyles.borderRadius).not.toBe('0px');
      expect(inputStyles.padding).not.toBe('0px');
    }
    
    // Check textarea styling
    const textareas = page.locator('textarea');
    if (await textareas.count() > 0) {
      const textareaStyles = await textareas.first().evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          border: computed.border,
          borderRadius: computed.borderRadius,
          minHeight: computed.minHeight
        };
      });
      
      expect(textareaStyles.borderRadius).not.toBe('0px');
    }
    
    // Take screenshot of form elements
    await page.screenshot({ 
      path: 'screenshots/form-elements-styled.png',
      clip: { x: 0, y: 200, width: 800, height: 600 }
    });
  });

  test('badges and status indicators are styled', async ({ page }) => {
    await page.goto('/demo/components');
    await page.waitForLoadState('networkidle');
    
    // Look for badges
    const badges = page.locator('[data-slot="badge"]');
    if (await badges.count() > 0) {
      const badgeStyles = await badges.first().evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          borderRadius: computed.borderRadius,
          padding: computed.padding,
          fontSize: computed.fontSize
        };
      });
      
      // Badges should have proper styling
      expect(badgeStyles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
      expect(badgeStyles.borderRadius).not.toBe('0px');
    }
    
    // Take screenshot of badges section
    await page.screenshot({ 
      path: 'screenshots/badges-styled.png',
      clip: { x: 0, y: 800, width: 800, height: 400 }
    });
  });
});
