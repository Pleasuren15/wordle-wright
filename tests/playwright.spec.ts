import { test, expect } from '@playwright/test';

test('has wordle title', async ({ page }) => {
  await page.goto('https://www.nytimes.com/games/wordle/index.html');
  await page.waitForLoadState('networkidle');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Wordle/);
});

test('get go-to game play', async ({ page }) => {
  await page.goto('https://www.nytimes.com/games/wordle/index.html');

  // Get Play button and click it.
  const playButton = page.getByRole('button', { name: 'Play' });
  await playButton.click();
  await page.waitForTimeout(3000); // Wait for 3 seconds to ensure the game loads.
  await page.screenshot({ path: 'wordle-gameplay.png' });
  await page.waitForTimeout(3000); // Wait for 3 seconds to ensure the game loads.

  // Click bottom left close button to close the instructions modal.
  const closeButton = page.locator('button[aria-label="Close"]');
  await closeButton.click();
  await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the modal closes.
  await page.screenshot({ path: 'wordle-after-close-modal.png' });

  // Type a word into the game.
  await page.keyboard.type('CRANE');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000); // Wait for 2 seconds to see the result.
  await page.screenshot({ path: 'wordle-after-guess.png' });

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Wordle/);
});
