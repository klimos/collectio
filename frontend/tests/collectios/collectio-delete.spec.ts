import { test, expect } from '@playwright/test';


test('Delete empty collection', async ({ page }) => {
  // Create a new collection to be deleted
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Delete Empty Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that new collection has been created
  await expect(page.getByText('Playwright Delete Empty Collection')).toBeVisible();

  // Delete the new collection
  await page.getByRole('link', { name: 'Playwright Delete Empty Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Delete Collection' }).click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this collection and all its items?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that deleted collection is no longer on the list
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Delete Empty Collection')).toHaveCount(0);

});


test('Delete non-empty collection', async ({ page }) => {
  // Create a new collection to be deleted
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Delete Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that new collection has been created
  await expect(page.getByText('Playwright Delete Collection')).toBeVisible();

  // Add a new item
  await page.getByRole('link', { name: 'Playwright Delete Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Delete the new collection
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Delete Collection' }).click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this collection and all its items?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that deleted collection is no longer on the list
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Delete Collection')).toHaveCount(0);

});


test('Cancel delete collection', async ({ page }) => {
  // Create a new collection to be deleted
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Delete Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that new collection has been created
  await expect(page.getByText('Playwright Cancel Delete Collection')).toBeVisible();

  // Delete the new collection
  await page.getByRole('link', { name: 'Playwright Cancel Delete Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Delete Collection' }).click();

  // Cancel delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this collection and all its items?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Cancel' }).click();

  // Verify that collection has not been deleted and is still open in edit mode
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.locator('.form-group', { hasText: 'Name' }).locator('input'))
    .toHaveValue('Playwright Cancel Delete Collection');
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();

  // Verify that collection still appears on the list
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await page.getByRole('link', { name: 'Back to collections' }).click();
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Cancel Delete Collection')).toBeVisible();

});


test('Delete when updating collection', async ({ page }) => {
  // Create a collection to be updated
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Update Delete Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created
  await expect(page.getByText('Playwright Update Delete Collection')).toBeVisible();

  // Update the collection
  await page.getByRole('link', { name: 'Playwright Update Delete Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await page.getByLabel('Name').fill('Playwright Deleted Collection');

  // But delete the collection instead of saving changes
  await page.getByRole('button', { name: 'Delete Collection' }).click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this collection and all its items?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that collection is not the list under old or new name
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Update Delete Collection')).toHaveCount(0);
  await expect(page.getByText('Playwright Deleted Collection')).toHaveCount(0);

});
