import { test, expect } from '@playwright/test';

const booking = 'https://booking.trackmangolf.com/venues/the-scratch-club/booking/simulator-bays';
const portal = 'https://portal.trackmangolf.com/';

test('customer can open the guide and reach each instruction from the main menu', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'How to Play' }).click();
  await expect(page).toHaveURL(/\/how-to-play$/);
  await expect(page.getByRole('heading', { name: 'How to Play at The Scratch Club' })).toBeVisible();
  const guide = page.getByRole('navigation', { name: 'Guide sections' });
  for (const id of ['create-account', 'book-a-bay', 'cancel-booking', 'arrive-and-login', 'game-settings', 'extend-booking']) {
    await expect(guide.locator(`a[href="#${id}"]`)).toBeVisible();
    await guide.locator(`a[href="#${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`section[id="${id}"]`)).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Register with TrackMan' })).toHaveAttribute('href', portal);
  await expect(page.getByRole('link', { name: 'Book a Bay Online' })).toHaveAttribute('href', booking);
  await expect(page.getByRole('link', { name: /iPhone · App Store/ })).toHaveAttribute('href', /apps\.apple\.com/);
  await expect(page.getByRole('link', { name: /Android · Google Play/ })).toHaveAttribute('href', /play\.google\.com/);
});

test('mobile menu exposes How to Play without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await nav.getByRole('link', { name: 'How to Play' }).click();
  await expect(page).toHaveURL(/\/how-to-play$/);
  await expect(page.getByRole('heading', { name: 'How to Play at The Scratch Club' })).toBeVisible();
  const scroll = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, screen: document.documentElement.clientWidth }));
  expect(scroll.width).toBeLessThanOrEqual(scroll.screen);
});

test('Locations and FAQ point to the first-visit guide', async ({ page }) => {
  await page.goto('/locations');
  await expect(page.getByRole('link', { name: 'First visit? How to Play' })).toHaveAttribute('href', '/how-to-play');
  await page.goto('/faq');
  await expect(page.getByRole('link', { name: 'How to Play: Step-by-Step Guide' })).toHaveAttribute('href', '/how-to-play');
});
