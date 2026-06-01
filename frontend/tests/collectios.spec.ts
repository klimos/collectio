import { test, expect } from '@playwright/test';


test('Create collection', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Create Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that created collection appears on the list
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Create Collection')).toBeVisible();

  // Verify that created collection is empty
  await page.getByRole('link', {name: 'Playwright Create Collection'}).click();
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();

});


test('Cancel create collection', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Create Collection');

  // But do not confirm creation
  await page.getByRole('link', { name: 'Back to collections' }).click();

  // Verify that collection has not been created
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Cancel Create Collection')).toHaveCount(0);

});


test('Update collection', async ({ page }) => {
  // Create a collection to be updated
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Old Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Old Collection')).toBeVisible();

  // Update the collection
  await page.getByRole('link', { name: 'Playwright Old Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Name').fill('Playwright Updated Collection');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify that collection has been updated
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Updated Collection')).toBeVisible();
  await expect(page.getByText('Playwright Old Collection')).toHaveCount(0);

  // Verify that collection with new name appears on the list
  await page.getByRole('link', { name: 'Back to collections' }).click();
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Updated Collection')).toBeVisible();
  await expect(page.getByText('Playwright Old Collection')).toHaveCount(0);

});


test('Cancel update collection', async ({ page }) => {
  // Create a collection to be updated
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Update Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Cancel Update Collection')).toBeVisible();

  // Update the collection
  await page.getByRole('link', { name: 'Playwright Cancel Update Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Name').fill('Playwright New Collection');

  // But do not confirm the update
  await page.getByRole('button', { name: 'Cancel Changes' }).click();

  // Verify that collection has not been updated
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Cancel Update Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Collection')).toHaveCount(0);

  // Verify that collection with old name appears on the list
  await page.getByRole('link', { name: 'Back to collections' }).click();
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Cancel Update Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Collection')).toHaveCount(0);

});


test('Delete empty collection', async ({ page }) => {
  // Create a new collection to be deleted
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Delete Empty Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that new collection has been created
  await expect(page).toHaveURL(/collectios/);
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
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Delete Collection')).toBeVisible();

  // Add a new item
  await page.getByRole('link', { name: 'Playwright Delete Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page).toHaveURL(/collectio/);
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
  await expect(page).toHaveURL(/collectios/);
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

  // Verify that collection has not been deleted
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.getByLabel('Name')).toHaveValue('Playwright Cancel Delete Collection');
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
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Update Delete Collection')).toBeVisible();

  // Update the collection
  await page.getByRole('link', { name: 'Playwright Update Delete Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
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
