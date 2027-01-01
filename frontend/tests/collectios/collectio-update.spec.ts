import { test, expect } from '@playwright/test';


test('Verify all attributes populated on update collection page', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Collection Attributes');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created and open it for edit
  await expect(page.getByText('Playwright Collection Attributes')).toBeVisible();
  await page.getByRole('link', { name: 'Playwright Collection Attributes' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);

  // Verify Collection Type input field
  await expect(page.locator('.form-group', { hasText: 'Name' }).locator('input'))
    .toHaveValue('Playwright Collection Attributes');

  // Verify Collection Type dropdown list
  await expect(page.getByLabel('Type')).toBeVisible();
  await expect(page.getByLabel('Type')).toHaveValue('1');
  await expect(page.getByLabel('Type').locator('option:checked')).toHaveText('Video Games');

});


test('Update collection', async ({ page }) => {
  // Create a new collection to be updated
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Old Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created and open it for edit
  await expect(page.getByText('Playwright Old Collection')).toBeVisible();
  await page.getByRole('link', { name: 'Playwright Old Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);

  // Update the collection
  await page.getByLabel('Name').fill('Playwright Updated Collection');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify that collection has been updated
  await expect(page).toHaveURL(/collectio/);
  await expect(page.locator('h1').getByText('Playwright Updated Collection')).toBeVisible();
  await expect(page.getByText('Playwright Old Collection')).toHaveCount(0);

  // Verify that collection with new name appears on the list
  await page.getByRole('link', { name: 'Back to collections' }).click();
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Updated Collection')).toBeVisible();
  await expect(page.getByText('Playwright Old Collection')).toHaveCount(0);

});


test('Collection type when updating collection', async ({ page }) => {
  // Create a new collection to be updated
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Update Type Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that collection has been created and open it for edit
  await expect(page.getByText('Playwright Update Type Collection')).toBeVisible();
  await page.getByRole('link', { name: 'Playwright Update Type Collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);

  // Verify that type dropdown is enabled for empty collection
  await expect(page.getByLabel('Type')).toBeEnabled();
  await page.getByRole('button', { name: 'Cancel Changes' }).click();
  await expect(page).toHaveURL(/collectio/);

  // Add new item
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright New Item');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify that type dropdown is disabled for collection with items
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.getByLabel('Type')).toBeDisabled();

  // Delete the item
  await page.locator('li.item-row', {
    has: page.getByText('Playwright New Item')
  }).locator('button.item-delete-button').click();
  await expect(page.getByText(
    'Are you sure you want to delete this item?'
  )).toBeVisible();
  await page.locator('app-confirm-modal').getByRole('button', { name: 'Delete' }).click();

  // Verify that type dropdown is enabled again for an empty collection
  await expect(page).toHaveURL(/collectio\/.*\/edit/);
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();
  await expect(page.getByLabel('Type')).toBeEnabled();

});


test('Cancel update collection', async ({ page }) => {
  // Create a new collection to be updated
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

  // But do not confirm the update - Cancel button
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();

  // Verify that collection has not been updated
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Cancel Update Collection')).toBeVisible();
  await expect(page.getByText('Playwright New Collection')).toHaveCount(0);

  // Update the collection again
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Name').fill('Playwright New Collection');

  // But do not confirm the update - Cancel Changes button
  await expect(page.getByLabel('Type')).toBeEnabled();
  await page.getByRole('button', { name: 'Cancel Changes'}).click();
  await expect(page).toHaveURL(/collectio/);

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
