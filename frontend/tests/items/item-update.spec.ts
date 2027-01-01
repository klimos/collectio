import { test, expect } from '@playwright/test';


test('Verify all attributes populated on update item page', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright All Attributes Update Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add new item with all fields
  await page.getByRole('link', { name: 'Playwright All Attributes Update Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByLabel('Genre').fill('RPG');
  await page.getByLabel('Developer').fill('CD Projekt Red');
  await page.getByLabel('Publisher').fill('CD Projekt');
  await page.getByLabel('Platform').fill('PlayStation 5');
  await page.getByLabel('Release Year').fill('2022');
  await page.getByLabel('Release Month').fill('12');
  await page.getByLabel('Release Day').fill('14');
  await page.getByLabel('SKU / EAN').fill('PPSA-03977');
  await page.getByLabel('Edition').fill('Complete Edition');
  await page.getByLabel('Region').fill('EU');
  await page.getByLabel('Language on Box').fill('English');
  await page.getByLabel('Completeness').fill('Sealed');
  await page.getByLabel('Condition').fill('New');
  await page.getByLabel('Metacritic URL')
    .fill('https://www.metacritic.com/game/the-witcher-3-wild-hunt/');
  await page.getByLabel('MobyGames URL')
    .fill('https://www.mobygames.com/game/76174/the-witcher-3-wild-hunt/');
  await page.getByLabel('Completion Status').fill('Completed');
  await page.getByLabel('Notes').fill('One of the best games ever made');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and open it for edit
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toBeVisible();
  await page.getByRole('link', { name: 'The Witcher 3: Wild Hunt' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Verify attributes of the created item
  await expect(page.locator('.form-group', { hasText: 'Name' }).locator('input'))
    .toHaveValue('The Witcher 3: Wild Hunt');
  await expect(page.locator('.form-group', { hasText: 'Description' }).locator('input'))
    .toHaveValue('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await expect(page.locator('.form-group', { hasText: 'Series / Franchise' }).locator('input'))
    .toHaveValue('The Witcher');
  await expect(page.locator('.form-group', { hasText: 'Genre' }).locator('input'))
    .toHaveValue('RPG');
  await expect(page.locator('.form-group', { hasText: 'Developer' }).locator('input'))
    .toHaveValue('CD Projekt Red');
  await expect(page.locator('.form-group', { hasText: 'Publisher' }).locator('input'))
    .toHaveValue('CD Projekt');
  await expect(page.locator('.form-group', { hasText: 'Platform' }).locator('input'))
    .toHaveValue('PlayStation 5');
  await expect(page.locator('.form-group', { hasText: 'Release Year' }).locator('input'))
    .toHaveValue('2022');
  await expect(page.locator('.form-group', { hasText: 'Release Month' }).locator('input'))
    .toHaveValue('12');
  await expect(page.locator('.form-group', { hasText: 'Release Day' }).locator('input'))
    .toHaveValue('14');
  await expect(page.locator('.form-group', { hasText: 'SKU / EAN' }).locator('input'))
    .toHaveValue('PPSA-03977');
  await expect(page.locator('.form-group', { hasText: 'Edition' }).locator('input'))
    .toHaveValue('Complete Edition');
  await expect(page.locator('.form-group', { hasText: 'Region' }).locator('input'))
    .toHaveValue('EU');
  await expect(page.locator('.form-group', { hasText: 'Language on Box' }).locator('input'))
    .toHaveValue('English');
  await expect(page.locator('.form-group', { hasText: 'Completeness' }).locator('input'))
    .toHaveValue('Sealed');
  await expect(page.locator('.form-group', { hasText: 'Condition' }).locator('input'))
    .toHaveValue('New');
  await expect(page.locator('.form-group', { hasText: 'Metacritic URL' }).locator('input'))
    .toHaveValue('https://www.metacritic.com/game/the-witcher-3-wild-hunt/');
  await expect(page.locator('.form-group', { hasText: 'MobyGames URL' }).locator('input'))
    .toHaveValue('https://www.mobygames.com/game/76174/the-witcher-3-wild-hunt/');
  await expect(page.locator('.form-group', { hasText: 'Completion Status' }).locator('input'))
    .toHaveValue('Completed');
  await expect(page.locator('.form-group', { hasText: 'Notes' }).locator('input'))
    .toHaveValue('One of the best games ever made');

});


test('Update item from item details', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Update Item Details Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add new item with required fields only
  await page.getByRole('link', { name: 'Playwright Update Item Details Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Tennis for Two');
  await page.getByLabel('Genre').fill('Sports');
  await page.getByLabel('Developer').fill('William Higinbotham');
  await page.getByLabel('Publisher').fill('Brookhaven National Laboratory');
  await page.getByLabel('Platform').fill('Analog Computer');
  await page.getByLabel('Release Year').fill('1958');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and open it for edit (from item details page)
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item - fill in all the fields
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByLabel('Genre').fill('RPG');
  await page.getByLabel('Developer').fill('CD Projekt Red');
  await page.getByLabel('Publisher').fill('CD Projekt');
  await page.getByLabel('Platform').fill('PlayStation 5');
  await page.getByLabel('Release Year').fill('2022');
  await page.getByLabel('Release Month').fill('12');
  await page.getByLabel('Release Day').fill('14');
  await page.getByLabel('SKU / EAN').fill('PPSA-03977');
  await page.getByLabel('Edition').fill('Complete Edition');
  await page.getByLabel('Region').fill('EU');
  await page.getByLabel('Language on Box').fill('English');
  await page.getByLabel('Completeness').fill('Sealed');
  await page.getByLabel('Condition').fill('New');
  await page.getByLabel('Metacritic URL')
    .fill('https://www.metacritic.com/game/the-witcher-3-wild-hunt/');
  await page.getByLabel('MobyGames URL')
    .fill('https://www.mobygames.com/game/76174/the-witcher-3-wild-hunt/');
  await page.getByLabel('Completion Status').fill('Completed');
  await page.getByLabel('Notes').fill('One of the best games ever made');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page).toHaveURL(/item\/\d+$/);

  // Verify that item has been updated on collection details page
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Update Item Details Collection')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toBeVisible();
  await expect(page.getByText('Tennis for Two')).toHaveCount(0);

  // Enter details of the item and verify all fields have been updated
  await page.getByRole('link', { name: 'The Witcher 3: Wild Hunt' }).click();
  await expect(page.locator('h1').getByText('The Witcher 3: Wild Hunt')).toBeVisible();
  await expect(page.getByText('Tennis for Two')).toHaveCount(0);
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toBeVisible();
  await expect(page.locator('tr', { hasText: 'Series / Franchise' })
    .locator('.attr-value')).toHaveText('The Witcher');
  await expect(page.locator('tr', { hasText: 'Genre' })
    .locator('.attr-value')).toHaveText('RPG');
  await expect(page.locator('tr', { hasText: 'Developer' })
    .locator('.attr-value')).toHaveText('CD Projekt Red');
  await expect(page.locator('tr', { hasText: 'Publisher' })
    .locator('.attr-value')).toHaveText('CD Projekt');
  await expect(page.locator('tr', { hasText: 'Platform' })
    .locator('.attr-value')).toHaveText('PlayStation 5');
  await expect(page.locator('tr', { hasText: 'Release Year' })
    .locator('.attr-value')).toHaveText('2022');
  await expect(page.locator('tr', { hasText: 'Release Month' })
    .locator('.attr-value')).toHaveText('12');
  await expect(page.locator('tr', { hasText: 'Release Day' })
    .locator('.attr-value')).toHaveText('14');
  await expect(page.locator('tr', { hasText: 'SKU / EAN' })
    .locator('.attr-value')).toHaveText('PPSA-03977');
  await expect(page.locator('tr', { hasText: 'Edition' })
    .locator('.attr-value')).toHaveText('Complete Edition');
  await expect(page.locator('tr', { hasText: 'Region' })
    .locator('.attr-value')).toHaveText('EU');
  await expect(page.locator('tr', { hasText: 'Language on Box' })
    .locator('.attr-value')).toHaveText('English');
  await expect(page.locator('tr', { hasText: 'Completeness' })
    .locator('.attr-value')).toHaveText('Sealed');
  await expect(page.locator('tr', { hasText: 'Condition' })
    .locator('.attr-value')).toHaveText('New');
  await expect(page.locator('tr', { hasText: 'Metacritic URL' })
    .locator('.attr-value'))
    .toHaveText('https://www.metacritic.com/game/the-witcher-3-wild-hunt/');
  await expect(page.locator('tr', { hasText: 'MobyGames URL' })
    .locator('.attr-value'))
    .toHaveText('https://www.mobygames.com/game/76174/the-witcher-3-wild-hunt/');
  await expect(page.locator('tr', { hasText: 'Completion Status' })
    .locator('.attr-value')).toHaveText('Completed');
  await expect(page.locator('tr', { hasText: 'Notes' })
    .locator('.attr-value')).toHaveText('One of the best games ever made');

});


test('Update item from collection item list', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Update Item List Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add new item with all fields
  await page.getByRole('link', { name: 'Playwright Update Item List Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByLabel('Genre').fill('RPG');
  await page.getByLabel('Developer').fill('CD Projekt Red');
  await page.getByLabel('Publisher').fill('CD Projekt');
  await page.getByLabel('Platform').fill('PlayStation 5');
  await page.getByLabel('Release Year').fill('2022');
  await page.getByLabel('Release Month').fill('12');
  await page.getByLabel('Release Day').fill('14');
  await page.getByLabel('SKU / EAN').fill('PPSA-03977');
  await page.getByLabel('Edition').fill('Complete Edition');
  await page.getByLabel('Region').fill('EU');
  await page.getByLabel('Language on Box').fill('English');
  await page.getByLabel('Completeness').fill('Sealed');
  await page.getByLabel('Condition').fill('New');
  await page.getByLabel('Metacritic URL')
    .fill('https://www.metacritic.com/game/the-witcher-3-wild-hunt/');
  await page.getByLabel('MobyGames URL')
    .fill('https://www.mobygames.com/game/76174/the-witcher-3-wild-hunt/');
  await page.getByLabel('Completion Status').fill('Completed');
  await page.getByLabel('Notes').fill('One of the best games ever made');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and open it for edit (from collection details page)
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toBeVisible();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.locator('li.item-row', {
    has: page.getByText('The Witcher 3: Wild Hunt')
  }).locator('a.item-action-link').click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item - remove non-required fields
  await page.getByLabel('Name').fill('Tennis for Two');
  await page.getByLabel('Description').clear();
  await page.getByLabel('Series / Franchise').clear();
  await page.getByLabel('Genre').fill('Sports');
  await page.getByLabel('Developer').fill('William Higinbotham');
  await page.getByLabel('Publisher').fill('Brookhaven National Laboratory');
  await page.getByLabel('Platform').fill('Analog Computer');
  await page.getByLabel('Release Year').fill('1958');
  await page.getByLabel('Release Month').clear();
  await page.getByLabel('Release Day').clear();
  await page.getByLabel('SKU / EAN').clear();
  await page.getByLabel('Edition').clear();
  await page.getByLabel('Region').clear();
  await page.getByLabel('Language on Box').clear();
  await page.getByLabel('Completeness').clear();
  await page.getByLabel('Condition').clear();
  await page.getByLabel('Metacritic URL').clear();
  await page.getByLabel('MobyGames URL').clear();
  await page.getByLabel('Completion Status').clear();
  await page.getByLabel('Notes').clear();
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page).toHaveURL(/item\/\d+$/);

  // Verify that item has been updated on collection details page
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Playwright Update Item List Collection')).toBeVisible();
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);

  // Enter details of the item and verify all fields have been updated
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await expect(page.locator('h1').getByText('Tennis for Two')).toBeVisible();
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toHaveCount(0);
  await expect(page.getByLabel('Series / Franchise')).toHaveCount(0);
  await expect(page.locator('tr', { hasText: 'Genre' })
    .locator('.attr-value')).toHaveText('Sports');
  await expect(page.locator('tr', { hasText: 'Developer' })
    .locator('.attr-value')).toHaveText('William Higinbotham');
  await expect(page.locator('tr', { hasText: 'Publisher' })
    .locator('.attr-value')).toHaveText('Brookhaven National Laboratory');
  await expect(page.locator('tr', { hasText: 'Platform' })
    .locator('.attr-value')).toHaveText('Analog Computer');
  await expect(page.locator('tr', { hasText: 'Release Year' })
    .locator('.attr-value')).toHaveText('1958');
  await expect(page.getByLabel('Release Month')).toHaveCount(0);
  await expect(page.getByLabel('Release Day')).toHaveCount(0);
  await expect(page.getByLabel('SKU / EAN')).toHaveCount(0);
  await expect(page.getByLabel('Edition')).toHaveCount(0);
  await expect(page.getByLabel('Region')).toHaveCount(0);
  await expect(page.getByLabel('Language on Box')).toHaveCount(0);
  await expect(page.getByLabel('Completeness')).toHaveCount(0);
  await expect(page.getByLabel('Condition')).toHaveCount(0);
  await expect(page.getByLabel('Metacritic URL')).toHaveCount(0);
  await expect(page.getByLabel('MobyGames URL')).toHaveCount(0);
  await expect(page.getByLabel('Completion Status')).toHaveCount(0);
  await expect(page.getByLabel('Notes')).toHaveCount(0);
});


test('Cancel update item from item details', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Update Item Details Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add new item with required fields only
  await page.getByRole('link', {
    name: 'Playwright Cancel Update Item Details Collection'
  }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Tennis for Two');
  await page.getByLabel('Genre').fill('Sports');
  await page.getByLabel('Developer').fill('William Higinbotham');
  await page.getByLabel('Publisher').fill('Brookhaven National Laboratory');
  await page.getByLabel('Platform').fill('Analog Computer');
  await page.getByLabel('Release Year').fill('1958');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and open it for edit
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item, but do not confirm the change - Cancel button
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(page).toHaveURL(/item/);

  // Verify that item has not been updated on item details page and open it for edit again
  await expect(page.locator('h1').getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toHaveCount(0);
  await expect(page.getByLabel('Series / Franchise')).toHaveCount(0);
  await page.getByRole('link', { name: 'Edit' }).click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item, but do not confirm the change - Cancel Changes button
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByRole('button', { name: 'Cancel Changes' }).click();
  await expect(page).toHaveURL(/item/);

  // Verify that item has not been updated on item details page
  await expect(page.locator('h1').getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toHaveCount(0);
  await expect(page.getByLabel('Series / Franchise')).toHaveCount(0);

  // Go back to collection details and verify item has not been updated
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await expect(page.getByText('Playwright Cancel Update Item Details Collection')).toBeVisible();
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);

});


test('Cancel update item from collection item list', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Update Item List Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Add new item with required fields only
  await page.getByRole('link', { name: 'Playwright Cancel Update Item List Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Tennis for Two');
  await page.getByLabel('Genre').fill('Sports');
  await page.getByLabel('Developer').fill('William Higinbotham');
  await page.getByLabel('Publisher').fill('Brookhaven National Laboratory');
  await page.getByLabel('Platform').fill('Analog Computer');
  await page.getByLabel('Release Year').fill('1958');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and open it for edit
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.locator('li.item-row', {
    has: page.getByText('Tennis for Two')
  }).locator('a.item-action-link').click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item, but do not confirm the change - Cancel button
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByRole('button', { name: 'Cancel Changes' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);

  // Verify item has not been updated on collection details page
  await expect(page.getByLabel('Name'))
    .toHaveValue('Playwright Cancel Update Item List Collection');
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);

  // Verify that item has not been updated on item details page
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await expect(page.locator('h1').getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toHaveCount(0);
  await expect(page.getByLabel('Series / Franchise')).toHaveCount(0);

  // Go back to collection details and open the item for edit again
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.locator('li.item-row', {
    has: page.getByText('Tennis for Two')
  }).locator('a.item-action-link').click();
  await expect(page).toHaveURL(/item\/.*\/edit/);

  // Update an item, but do not confirm the change - Cancel Changes button
  await page.getByLabel('Name').fill('The Witcher 3: Wild Hunt');
  await page.getByLabel('Description')
    .fill('An open-world RPG based on the prose of Polish author Andrzej Sapkowski');
  await page.getByLabel('Series / Franchise').fill('The Witcher');
  await page.getByRole('button', { name: 'Cancel Changes' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/edit/);

  // Verify item has not been updated on collection details page
  await expect(page.getByLabel('Name'))
    .toHaveValue('Playwright Cancel Update Item List Collection');
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);

  // Verify that item has not been updated on item details page
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await expect(page.locator('h1').getByText('Tennis for Two')).toBeVisible();
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toHaveCount(0);
  await expect(page
    .getByText('An open-world RPG based on the prose of Polish author Andrzej Sapkowski'))
    .toHaveCount(0);
  await expect(page.getByLabel('Series / Franchise')).toHaveCount(0);

});
