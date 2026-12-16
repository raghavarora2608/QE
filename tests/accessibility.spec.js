import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('SauceDemo login page should have no WCAG 2.2 AA violations', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const results = await new AxeBuilder({ page })
    .withTags([
      'wcag2a',
      'wcag2aa',
      'wcag21a',
      'wcag21aa',
      'wcag22aa'
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});