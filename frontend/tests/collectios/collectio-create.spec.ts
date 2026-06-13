import { test, expect } from '@playwright/test';


test('Create collection', async ({ page }) => {
  // Enter create new collection page
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await expect(page).toHaveURL(/\/collectios\/new/);

  // Verify if Collection Type is present and has correct value pre-selected
  await expect(page.getByLabel('Type')).toBeVisible();
  await expect(page.getByLabel('Type')).toHaveValue('1');
  await expect(page.getByLabel('Type').locator('option:checked')).toHaveText('Video Games');

  // Fill in values and create a new collection
  await page.getByLabel('Name').fill('Playwright Create Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Verify that created collection appears on the list
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Create Collection')).toBeVisible();

  // Verify that created collection is empty
  await page.getByRole('link', {name: 'Playwright Create Collection'}).click();
  await expect(page).toHaveURL(/collectio/);
  await expect(page.locator('h1').getByText('Playwright Create Collection')).toBeVisible();
  await expect(page.getByText('This collection does not have any item yet.')).toBeVisible();

});


test('Cancel create collection', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Create Collection');
  await expect(page).toHaveURL(/\/collectios\/new/);

  // But do not confirm creation
  await page.getByRole('link', { name: 'Back to collections' }).click();

  // Verify that collection has not been created
  await expect(page).toHaveURL(/collectios/);
  await expect(page.getByText('Playwright Cancel Create Collection')).toHaveCount(0);

});
