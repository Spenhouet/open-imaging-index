import { expect, test } from '@playwright/test';

test('catalog filters by cohort and keeps the filters in the URL', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Medical imaging datasets');
  // The prerendered page shows only the first datasets, so take the total from the result count.
  const all = Number(await page.locator('[aria-live=polite] .tabular').innerText());
  expect(all).toBeGreaterThan(5);

  await page.getByRole('button', { name: 'FLAIR', exact: true }).first().click();
  await expect(page).toHaveURL(/contrasts=FLAIR/);
  await expect(page.locator('[aria-live=polite]')).not.toContainText('Loading');
  const filtered = await page.locator('article').count();
  expect(filtered).toBeLessThan(all);
  await expect(page.locator('article').first()).toContainText('Matching');

  await page.reload();
  await expect(page.locator('article')).toHaveCount(filtered);
  expect(errors).toEqual([]);
});

test('search finds a dataset by condition synonym', async ({ page }) => {
  await page.goto('/?q=alzheimer');
  // The prerendered page shows no loading state before hydration, so wait for a matching result itself.
  await expect(
    page
      .locator('article h3')
      .filter({ hasText: /ADNI|OASIS/ })
      .first()
  ).toBeVisible();
});

test('dataset page shows license rules with quotes and structured data', async ({ page }) => {
  await page.goto('/datasets/ixi/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('IXI');
  await expect(page.locator('#license')).toContainText('Commercial use');
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(JSON.parse(ld!)['@type']).toBe('Dataset');
});

test('explore builds a cohort with linked charts, a shortlist and a comparison', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/explore/');
  await expect(page.locator('#cohort-title')).toBeVisible();
  const before = await page.locator('#cohort-title + div').innerText();
  await page.locator('section[aria-label=Breakdowns] button', { hasText: 'MRI' }).first().click();
  await expect(page).toHaveURL(/modality=MR/);
  await expect(page.locator('#cohort-title + div')).not.toHaveText(before);
  await page.getByRole('button', { name: 'Commercial use', exact: true }).click();
  await expect(page).toHaveURL(/rules=commercial_use/);
  const boxes = page.locator('section[aria-labelledby=table-title] tbody [role=checkbox]');
  await boxes.nth(0).click();
  await boxes.nth(1).click();
  await page.getByRole('link', { name: /Compare \(2\)/ }).click();
  await expect(page).toHaveURL(/compare\/\?ids=/);
  await expect(page.locator('thead th')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('skills page offers install commands and skill downloads', async ({ page, request }) => {
  await page.goto('/skills/');
  await expect(page.getByText('/plugin install open-imaging-index@open-imaging-index')).toBeVisible();
  await page.getByRole('tab', { name: /Codex/ }).click();
  await expect(page.getByText('npx skills add Spenhouet/open-imaging-index').first()).toBeVisible();
  const zip = await request.get('/skills/find-imaging-datasets.zip');
  expect(zip.status()).toBe(200);
  expect((await zip.body()).subarray(0, 2).toString()).toBe('PK');
  const llms = await request.get('/llms.txt');
  expect(await llms.text()).toContain('# Open Imaging Index');
});

test('catalog pages through results, keeps the page in the URL and resets it on a filter change', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[aria-live=polite]')).not.toContainText('Loading');
  await expect(page.locator('article')).toHaveCount(30);
  const first = await page.locator('article h3').first().innerText();

  await page.getByRole('link', { name: 'Page 2', exact: true }).click();
  await expect(page).toHaveURL(/[?&]page=2(&|$)/);
  await expect(page.locator('article h3').first()).not.toHaveText(first);
  const second = await page.locator('article h3').first().innerText();

  await page.reload();
  await expect(page.locator('article h3').first()).toHaveText(second);

  await page.getByRole('button', { name: 'FLAIR', exact: true }).first().click();
  await expect(page).not.toHaveURL(/page=/);
  await expect(page.getByRole('contentinfo')).toBeVisible();
});

test('datasets and explore share one selection, also after visiting a dataset page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[aria-live=polite]')).not.toContainText('Loading');
  const search = page.locator('aside').first().locator('input[type=search]');
  await search.fill('glioma');
  await page.getByRole('button', { name: 'FLAIR', exact: true }).first().click();
  await expect(page).toHaveURL(/contrasts=FLAIR/);

  await page.getByRole('navigation', { name: 'View' }).getByRole('link', { name: 'Explore' }).click();
  await expect(page).toHaveURL(/explore\/\?q=glioma&contrasts=FLAIR/);
  await expect(search).toHaveValue('glioma');

  await page.goto('/datasets/brats-2021/');
  await page.getByRole('banner').getByRole('link', { name: 'Datasets' }).first().click();
  await expect(page).toHaveURL(/\?q=glioma&contrasts=FLAIR/);
  await expect(search).toHaveValue('glioma');
});

test('catalog filters by specimen and voxel size, and the dataset page lists the sizes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[aria-live=polite]')).not.toContainText('Loading');
  const total = page.locator('[aria-live=polite] .tabular');
  const all = Number(await total.innerText());

  await page.getByRole('button', { name: 'In vivo or ex vivo' }).click();
  await page.getByRole('checkbox', { name: /^Ex vivo/ }).click();
  await expect(page).toHaveURL(/specimen=ex_vivo/);
  await expect.poll(async () => Number(await total.innerText())).toBeLessThan(all);

  await page.getByLabel('Largest voxel size in mm').fill('0.1');
  await page.getByLabel('Largest voxel size in mm').press('Enter');
  await expect(page).toHaveURL(/voxel=0-0\.1/);
  const names = page.locator('article h3');
  await expect(names.filter({ hasText: 'BigBrain' })).toBeVisible();
  await expect(names.filter({ hasText: 'Extremely Brilliant Brain' })).toBeVisible();

  await page.goto('/datasets/bigbrain/');
  await expect(page.getByRole('table').filter({ hasText: '20 µm isotropic' }).first()).toBeVisible();
});
