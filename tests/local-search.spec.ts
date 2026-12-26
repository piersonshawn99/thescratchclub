import { test, expect } from '@playwright/test';

const bookingUrl = 'https://booking.trackmangolf.com/venues/the-scratch-club/booking/simulator-bays';

test('location page gives golfers directions and a direct booking link', async ({ page }) => {
  await page.goto('/locations');
  await expect(page).toHaveTitle(/Pinckney & Hamburg Indoor Golf/);
  await expect(page.getByRole('heading', { name: 'Indoor Golf Near Pinckney & Hamburg' })).toBeVisible();
  const address = page.locator('address');
  await expect(address).toContainText('9588 Chilson Commons Circle');
  await expect(address).toContainText('Pinckney, MI 48169');
  const visit = page.getByRole('region', { name: 'The Scratch Club' });
  await expect(visit.getByRole('link', { name: 'Book a Bay', exact: true })).toHaveAttribute('href', bookingUrl);
  const directions = await visit.getByRole('link', { name: 'Get Directions' }).getAttribute('href');
  expect(new URL(directions!).searchParams.get('destination')).toBe('9588 Chilson Commons Circle, Pinckney, MI 48169');
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data.name).toBe('The Scratch Club');
  expect(data.address.addressLocality).toBe('Pinckney');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(visit.getByRole('link', { name: 'Book a Bay', exact: true })).toBeVisible();
  await expect(visit.getByRole('link', { name: 'Get Directions' })).toBeVisible();
});

test('About and TrackMan Bays use the club booking destination', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('link', { name: 'Book a Visit' })).toHaveAttribute('href', bookingUrl);
  await page.goto('/trackman-bays');
  const bayLinks = page.locator('main a').filter({ hasText: /^Book a Bay$/ });
  await expect(bayLinks).toHaveCount(2);
  await expect(bayLinks.nth(0)).toHaveAttribute('href', bookingUrl);
  await expect(bayLinks.nth(1)).toHaveAttribute('href', bookingUrl);
  await expect(page.locator('footer')).toContainText('Pinckney, MI 48169');
});
