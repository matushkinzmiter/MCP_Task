import { test, expect } from '@playwright/test';

test('EPAM Services -> Explore Our Client Work shows Client Work text', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesLink = page.locator('a[href="/services"]').first();
  await servicesLink.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  await servicesLink.evaluate((element) => (element as HTMLElement).click());

  const exploreClientWorkLink = page.getByRole('link', { name: /Explore Our Client Work/i }).first();
  await exploreClientWorkLink.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  await exploreClientWorkLink.evaluate((element) => (element as HTMLElement).click());

  await expect(page.getByText('Client Work', { exact: false }).nth(0)).toBeVisible();
});
