import { test, expect } from '@playwright/test';

test('has wordle title', async ({ page }) => {
  await page.goto('https://www.nytimes.com/games/wordle/index.html');
  await page.waitForLoadState('networkidle');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Wordle/);
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://www.nytimes.com/games/wordle/index.html');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
