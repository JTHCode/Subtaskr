# E2E Testing with Playwright

This directory contains end-to-end tests for the Substaskr application using Playwright.

## Available Test Scripts

- `npm run test:e2e` - Run all e2e tests headlessly
- `npm run test:e2e:ui` - Run tests with Playwright UI mode (great for debugging)
- `npm run test:e2e:headed` - Run tests in headed mode (see browser)
- `npm run test:e2e:debug` - Run tests in debug mode with step-by-step execution

## Test Structure

### `/e2e/demo.spec.ts`
Tests all demo pages including:
- Homepage functionality
- Dashboard access
- Demo components rendering
- Typography demo
- Design tokens demo
- Responsive design testing

### `/e2e/accessibility.spec.ts`
Accessibility testing including:
- WCAG compliance checking with axe-core
- Keyboard navigation testing
- Focus management
- Skip link functionality

## Running Tests During Development

The Playwright configuration is set up to automatically start your dev server (`npm run dev`) before running tests. This means:

1. **For AI agents**: You can run `npm run test:e2e` and Playwright will automatically start the dev server at `http://localhost:3000` and run tests against it.

2. **Manual testing**: Same workflow - just run the test command and everything starts automatically.

3. **CI/CD**: Tests will start a fresh server instance for testing.

## Test Artifacts

Tests generate several artifacts:
- **Screenshots**: Saved to `/screenshots/` directory for visual verification
- **Videos**: Recorded on test failures (saved to `test-results/`)
- **Traces**: Detailed execution traces for debugging failures
- **HTML Report**: Comprehensive test report in `playwright-report/`

## For Cursor AI Agents

When you need to verify your demo website:

1. **Quick verification**: `npm run test:e2e` 
2. **Visual debugging**: `npm run test:e2e:ui`
3. **Check specific page**: Modify the test files to focus on specific areas
4. **Accessibility check**: The accessibility tests will catch common WCAG violations

The tests are designed to work with your current demo structure and will automatically adapt as you add new demo pages or components.
