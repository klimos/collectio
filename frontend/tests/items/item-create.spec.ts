import { test, expect } from '@playwright/test';


test('Verify all attributes on create item page', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Create Attributes Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Navigate to item creation page
  await page.getByRole('link', { name: 'Playwright Create Attributes Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/new-item/);

  // Verify Item Name
  const nameGroup = page.locator('.form-group', { hasText: 'Name' });
  await expect(nameGroup.locator('label')).toContainText('Name');
  await expect(nameGroup.locator('input')).toHaveAttribute('placeholder', 'Item name');
  await expect(nameGroup.locator('.required-marker')).toBeVisible();
  await expect(nameGroup.locator('.required-marker')).toHaveText('*');

  // Verify Item Description
  const descriptionGroup = page.locator('.form-group', { hasText: 'Description' });
  await expect(descriptionGroup.locator('label')).toContainText('Description');
  await expect(descriptionGroup.locator('input')).toHaveAttribute('placeholder', 'Description');
  await expect(descriptionGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Series / Franchise
  const franchiseGroup = page.locator('.form-group', { hasText: 'Series / Franchise' });
  await expect(franchiseGroup.locator('label')).toContainText('Series / Franchise');
  await expect(franchiseGroup.locator('input'))
    .toHaveAttribute('placeholder', 'Series / Franchise');
  await expect(franchiseGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Genre
  const genreGroup = page.locator('.form-group', { hasText: 'Genre' });
  await expect(genreGroup.locator('label')).toContainText('Genre');
  await expect(genreGroup.locator('input')).toHaveAttribute('placeholder', 'Genre');
  await expect(genreGroup.locator('.required-marker')).toBeVisible();
  await expect(genreGroup.locator('.required-marker')).toHaveText('*');

  // Verify attribute - Developer
  const developerGroup = page.locator('.form-group', { hasText: 'Developer' });
  await expect(developerGroup.locator('label')).toContainText('Developer');
  await expect(developerGroup.locator('input')).toHaveAttribute('placeholder', 'Developer');
  await expect(developerGroup.locator('.required-marker')).toBeVisible();
  await expect(developerGroup.locator('.required-marker')).toHaveText('*');

  // Verify attribute - Publisher
  const publisherGroup = page.locator('.form-group', { hasText: 'Publisher' });
  await expect(publisherGroup.locator('label')).toContainText('Publisher');
  await expect(publisherGroup.locator('input')).toHaveAttribute('placeholder', 'Publisher');
  await expect(publisherGroup.locator('.required-marker')).toBeVisible();
  await expect(publisherGroup.locator('.required-marker')).toHaveText('*');

  // Verify attribute - Platform
  const platformGroup = page.locator('.form-group', { hasText: 'Platform' });
  await expect(platformGroup.locator('label')).toContainText('Platform');
  await expect(platformGroup.locator('input')).toHaveAttribute('placeholder', 'Platform');
  await expect(platformGroup.locator('.required-marker')).toBeVisible();
  await expect(platformGroup.locator('.required-marker')).toHaveText('*');

  // Verify attribute - Release Year
  const releaseYearGroup = page.locator('.form-group', { hasText: 'Release Year' });
  await expect(releaseYearGroup.locator('label')).toContainText('Release Year');
  await expect(releaseYearGroup.locator('input')).toHaveAttribute('placeholder', 'Release Year');
  await expect(releaseYearGroup.locator('.required-marker')).toBeVisible();
  await expect(releaseYearGroup.locator('.required-marker')).toHaveText('*');

  // Verify attribute - Release Month
  const releaseMonthGroup = page.locator('.form-group', { hasText: 'Release Month' });
  await expect(releaseMonthGroup.locator('label')).toContainText('Release Month');
  await expect(releaseMonthGroup.locator('input')).toHaveAttribute('placeholder', 'Release Month');
  await expect(releaseMonthGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Release Day
  const releaseDayGroup = page.locator('.form-group', { hasText: 'Release Day' });
  await expect(releaseDayGroup.locator('label')).toContainText('Release Day');
  await expect(releaseDayGroup.locator('input')).toHaveAttribute('placeholder', 'Release Day');
  await expect(releaseDayGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - SKU / EAN
  const skuEanGroup = page.locator('.form-group', { hasText: 'SKU / EAN' });
  await expect(skuEanGroup.locator('label')).toContainText('SKU / EAN');
  await expect(skuEanGroup.locator('input')).toHaveAttribute('placeholder', 'SKU / EAN');
  await expect(skuEanGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Edition
  const edtionGroup = page.locator('.form-group', { hasText: 'Edition' });
  await expect(edtionGroup.locator('label')).toContainText('Edition');
  await expect(edtionGroup.locator('input')).toHaveAttribute('placeholder', 'Edition');
  await expect(edtionGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Region
  const regionGroup = page.locator('.form-group', { hasText: 'Region' });
  await expect(regionGroup.locator('label')).toContainText('Region');
  await expect(regionGroup.locator('input')).toHaveAttribute('placeholder', 'Region');
  await expect(regionGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Language on Box
  const languageGroup = page.locator('.form-group', { hasText: 'Language on Box' });
  await expect(languageGroup.locator('label')).toContainText('Language on Box');
  await expect(languageGroup.locator('input')).toHaveAttribute('placeholder', 'Language on Box');
  await expect(languageGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Completeness
  const completenessGroup = page.locator('.form-group', { hasText: 'Completeness' });
  await expect(completenessGroup.locator('label')).toContainText('Completeness');
  await expect(completenessGroup.locator('input')).toHaveAttribute('placeholder', 'Completeness');
  await expect(completenessGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Condition
  const conditionGroup = page.locator('.form-group', { hasText: 'Condition' });
  await expect(conditionGroup.locator('label')).toContainText('Condition');
  await expect(conditionGroup.locator('input')).toHaveAttribute('placeholder', 'Condition');
  await expect(conditionGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Metacritic URL
  const metacriticUrlGroup = page.locator('.form-group', { hasText: 'Metacritic URL' });
  await expect(metacriticUrlGroup.locator('label')).toContainText('Metacritic URL');
  await expect(metacriticUrlGroup.locator('input'))
    .toHaveAttribute('placeholder', 'Metacritic URL');
  await expect(metacriticUrlGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - MobyGames URL
  const mobyGamesUrlGroup = page.locator('.form-group', { hasText: 'MobyGames URL' });
  await expect(mobyGamesUrlGroup.locator('label')).toContainText('MobyGames URL');
  await expect(mobyGamesUrlGroup.locator('input')).toHaveAttribute('placeholder', 'MobyGames URL');
  await expect(mobyGamesUrlGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Completion Status
  const completionStatusGroup = page.locator('.form-group', { hasText: 'Completion Status' });
  await expect(completionStatusGroup.locator('label')).toContainText('Completion Status');
  await expect(completionStatusGroup.locator('input'))
    .toHaveAttribute('placeholder', 'Completion Status');
  await expect(completionStatusGroup.locator('.required-marker')).toHaveCount(0);

  // Verify attribute - Notes
  const notesGroup = page.locator('.form-group', { hasText: 'Notes' });
  await expect(notesGroup.locator('label')).toContainText('Notes');
  await expect(notesGroup.locator('input')).toHaveAttribute('placeholder', 'Notes');
  await expect(notesGroup.locator('.required-marker')).toHaveCount(0);

});


test('Add item - only required attributes', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Required Attributes Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Navigate to item creation page
  await page.getByRole('link', { name: 'Playwright Required Attributes Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/new-item/);

  // Add a new item with only required fields
  await page.getByLabel('Name').fill('Tennis for Two');
  await page.getByLabel('Genre').fill('Sports');
  await page.getByLabel('Developer').fill('William Higinbotham');
  await page.getByLabel('Publisher').fill('Brookhaven National Laboratory');
  await page.getByLabel('Platform').fill('Analog Computer');
  await page.getByLabel('Release Year').fill('1958');
  await page.getByRole('button', { name: 'Create Item' }).click();

  // Verify an item has been added and enter its details
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('Tennis for Two')).toBeVisible();
  await page.getByRole('link', { name: 'Tennis for Two' }).click();
  await expect(page).toHaveURL(/item/);

  // Verify attributes of the created item
  await expect(page.locator('h1').getByText('Tennis for Two'))
    .toBeVisible();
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

});


test('Add item - all attributes', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright All Attributes Create Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Navigate to item creation page
  await page.getByRole('link', { name: 'Playwright All Attributes Create Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/new-item/);

  // Add a new item with all fields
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

  // Verify an item has been added and enter its details
  await expect(page).toHaveURL(/collectio/);
  await expect(page.getByText('The Witcher 3: Wild Hunt')).toBeVisible();
  await page.getByRole('link', { name: 'The Witcher 3: Wild Hunt' }).click();
  await expect(page).toHaveURL(/item/);

  // Verify attributes of the created item
  await expect(page.locator('h1').getByText('The Witcher 3: Wild Hunt'))
    .toBeVisible();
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


test('Cancel add new item', async ({ page }) => {
  // Create a new collection
  await page.goto('http://localhost:4200/collectios');
  await page.getByRole('link', { name: 'New Collection' }).click();
  await page.getByLabel('Name').fill('Playwright Cancel Create Item Collection');
  await page.getByRole('button', { name: 'Create Collection' }).click();

  // Navigate to item creation page
  await page.getByRole('link', { name: 'Playwright Cancel Create Item Collection' }).click();
  await page.getByRole('link', { name: 'New Item' }).click();
  await expect(page).toHaveURL(/collectio\/.*\/new-item/);

  // Add first item
  await page.getByLabel('Name').fill('Playwright Item 1');
  await page.getByLabel('Description').fill('Item 1 Description');
  await page.getByRole('button', { name: 'Create Item' }).click();
  await expect(page).toHaveURL(/item/);

  // Add second item
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright Item 2');
  await page.getByLabel('Description').fill('Item 2 Description');
  await page.getByRole('button', { name: 'Create Item' }).click();
  await expect(page).toHaveURL(/item/);

  // Add third item, but do not confirm
  await page.getByRole('link', { name: 'New Item' }).click();
  await page.getByLabel('Name').fill('Playwright Item 3');
  await page.getByLabel('Description').fill('Item 3 Description');
  await page.getByRole('link', { name: 'Back to collection' }).click();
  await expect(page).toHaveURL(/collectio/);

  // Verify that only two items have been added to the collection
  await expect(page.getByText('Playwright Cancel Create Item Collection')).toBeVisible();
  await expect(page.getByText('Playwright Item 1')).toBeVisible();
  await expect(page.getByText('Playwright Item 2')).toBeVisible();
  await expect(page.getByText('Playwright Item 3')).toHaveCount(0);

});
