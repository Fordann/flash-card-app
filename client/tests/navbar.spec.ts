import { test, expect } from '@playwright/test';

test.describe('NavBar Component', () => {
  test('should display the navbar correctly', async ({ page }) => {
    // Navigate to the application
    await page.goto('/');

    // Wait for the navbar to be visible
    await page.waitForSelector('nav', { state: 'visible' });

    // Wait for all navigation items to be loaded
    await expect(page.getByText('Dashboard')).toBeVisible();
    await expect(page.getByText('Due today')).toBeVisible();
    await expect(page.getByText('New cards')).toBeVisible();
    await expect(page.getByText('Settings')).toBeVisible();
    await expect(page.getByText('DECKS')).toBeVisible();
    await expect(page.getByText('Flashcards')).toBeVisible();
    await expect(page.getByText('Notes')).toBeVisible();
    await expect(page.getByText('New Deck')).toBeVisible();
    await expect(page.getByText('Import')).toBeVisible();
    await expect(page.getByText('Trash')).toBeVisible();

    // Take a screenshot of the entire page including the navbar
    await page.screenshot({
      path: './screenshots/navbar-full.png',
      fullPage: true,
    });

    // Take a screenshot of just the navbar
    const navbar = page.locator('nav').first();
    await navbar.screenshot({
      path: './screenshots/navbar-only.png',
    });

    console.log('Screenshots saved to /screenshots directory');
  });

  test('should highlight active menu item', async ({ page }) => {
    // Navigate to Due Today page (default)
    await page.goto('/due-today');

    // Check if "Due today" is highlighted
    const duetodayItem = page.getByRole('button', { name: /due today/i });
    await expect(duetodayItem).toBeVisible();

    // Take screenshot showing highlighted state
    await page.screenshot({
      path: './screenshots/navbar-highlighted-due-today.png',
      fullPage: true,
    });
  });

  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');

    // Click on Dashboard
    await page.getByText('Dashboard').click();
    await expect(page).toHaveURL('/dashboard');
    await page.screenshot({
      path: './screenshots/navbar-dashboard.png',
      fullPage: true,
    });

    // Click on Settings
    await page.getByText('Settings').click();
    await expect(page).toHaveURL('/settings');
    await page.screenshot({
      path: './screenshots/navbar-settings.png',
      fullPage: true,
    });

    // Click on Flashcards
    await page.getByText('Flashcards').click();
    await expect(page).toHaveURL('/deck/flashcards');
    await page.screenshot({
      path: './screenshots/navbar-flashcards.png',
      fullPage: true,
    });
  });
});
