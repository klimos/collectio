import { test, expect } from '@playwright/test';


test('Delete the only item from a collection', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Delete Single Item Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add a new item
  await page.getByRole('link', { name: 'Playwright Delete Single Item Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByLabel('Description').fill('New Item Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Delete the item
  await page.getByRole('link', { name: 'Playwright New Item' }).click();
  await page.getByRole('button', { name: 'Delete' }).click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that item has been deleted
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Delete Single Item Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Item')).toHaveCount(0);
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();

});


test('Delete one of many items in a collection', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Delete Multiple Item Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add first item
  await page.getByRole('link', { name: 'Playwright Delete Multiple Item Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright Item 1');
  await page.getByLabel('Description').fill('Item 1 Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Add second item
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright Item 2');
  await page.getByLabel('Description').fill('Item 2 Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Add third item
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright Item 3');
  await page.getByLabel('Description').fill('Item 3 Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify all three items have been added to the collection
  await expect(page.getByText('Playwright Delete Multiple Item Collection')).toBeVisible();
  await expect(page.getByText('Playwright Item 1')).toBeVisible();
  await expect(page.getByText('Playwright Item 2')).toBeVisible();
  await expect(page.getByText('Playwright Item 3')).toBeVisible();

  // Go to edit mode and delete second item
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.locator('li.item-row', {
    has: page.getByText('Playwright Item 2')
  }).locator('button.item-delete-button').click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that item has been deleted (and user is still on edit collection page)
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.getByLabel('Name')).toHaveValue('Playwright Delete Multiple Item Collection');
  await expect(page.getByText('Playwright Item 1')).toBeVisible();
  await expect(page.getByText('Playwright Item 2')).toHaveCount(0);
  await expect(page.getByText('Playwright Item 3')).toBeVisible();

});


test('Cancel delete item from item details', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Delete Item Details Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add a new item
  await page.getByRole('link', {
    name: 'Playwright Cancel Delete Item Details Collection'
  }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByLabel('Description').fill('New Item Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Delete the item
  await page.getByRole('link', { name: 'Playwright New Item' }).click();
  await page.getByRole('button', { name: 'Delete' }).click();

  // Cancel delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Cancel' }).click();

  // Verify that item has not been deleted
  await expect(page).toHaveURL(/item/);
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Verify that item is still visible on the collection details page
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await expect(page.getByText('Playwright Cancel Delete Item Details Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Item')).toBeVisible();

});


test('Cancel delete item from collection item list', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Delete Item List Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add a new item
  await page.getByRole('link', { name: 'Playwright Cancel Delete Item List Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByLabel('Description').fill('New Item Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Go to edit mode and delete item
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.locator('li.item-row', {
    has: page.getByText('Playwright New Item')
  }).locator('button.item-delete-button').click();

  // Cancel delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Cancel' }).click();

  // Verify that item has not been deleted (and user is still on edit collection page)
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.getByLabel('Name')).toHaveValue(
    'Playwright Cancel Delete Item List Collection'
  );
  await expect(page.getByText('Playwright New Item')).toBeVisible();

});


test('Delete when updating item', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Update Delete Item Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add a new item
  await page.getByRole('link', { name: 'Playwright Update Delete Item Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByLabel('Description').fill('New Item Description');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added
  await expect(page.getByText('Playwright New Item')).toBeVisible();

  // Update the item
  await page.getByRole('link', { name: 'Playwright New Item' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/item\/.*\/edit/);
  await page.getByLabel('Name').fill('Playwright Updated Item');
  await page.getByLabel('Description').fill('Updated Item Description');

  // But delete the item instead of saving changes
  await page.getByRole('button', { name: 'Delete' }).click();

  // Confirm delete on a modal dialog
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that item has been deleted
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Update Delete Item Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Item')).toHaveCount(0);
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();

});
