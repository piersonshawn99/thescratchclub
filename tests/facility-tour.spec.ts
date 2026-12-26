import { test, expect } from '@playwright/test';

test('Locations shows real facility photos and links directly to bay photos', async ({ page }) => {
  await page.goto('/locations');
  const photos = page.getByRole('region', { name: 'A Look Inside The Scratch Club' });
  await expect(photos.getByRole('img')).toHaveCount(4);
  await expect(photos.getByRole('img', { name: /Open connecting doors/ })).toBeVisible();
  await expect(photos.getByRole('img', { name: /Wide view of The Scratch Club/ })).toBeVisible();
  await expect(photos.getByRole('img', { name: /Actual Scratch Club private simulator suite/ })).toBeVisible();
  const visit = page.getByRole('region', { name: 'The Scratch Club' });
  await expect(visit.getByRole('link', { name: 'Book a Bay' })).toHaveAttribute('href', 'https://booking.trackmangolf.com/venues/the-scratch-club/booking/simulator-bays');
  await visit.getByRole('link', { name: 'View Our Bays' }).click();
  await expect(page).toHaveURL(/\/trackman-bays#suite-photos$/);
  const suites = page.getByRole('region', { name: 'Your Private Golf Suite' });
  await expect(suites.getByRole('img')).toHaveCount(2);
  await suites.getByRole('link', { name: 'Take a tour of The Scratch Club' }).click();
  await expect(page).toHaveURL(/\/about#facility-tour$/);
  const tour = page.getByRole('region', { name: 'Inside The Scratch Club' });
  await expect(tour.getByRole('img')).toHaveCount(5);
  for (const filename of ['club-overview.jpg','trackman-suite.jpg','suite-seating.jpg','lounge.jpg','putting-green.jpg','connecting-suites.jpg']) {
    expect((await page.request.get('/images/facility/' + filename)).ok()).toBeTruthy();
  }
});
