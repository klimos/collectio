import { test, expect } from '@playwright/test';


test('Read non-existing collection', async ({ page }) => {
  // Open a collection that doesn't exist
    await page.goto('http://localhost:4200/collectio/0');

  // Verify user is redirected to 404 page
  await expect(page).toHaveURL(/not-found/);
  await expect(page.getByText('404')).toBeVisible();
  await expect(page.getByText('The page you requested does not exist.')).toBeVisible();

  // Verify user can go back to list of collections
  await page.getByRole('link', { name: 'Back to collections' }).click();
  await expect(page).toHaveURL(/collectios/);

});
