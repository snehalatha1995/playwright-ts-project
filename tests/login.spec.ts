import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { closeReleaseNotesIfPresent } from '../pages/ModalHelper';

test('User lands on Zone Dashboard URL after login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  // Wait for navigation after clicking login
  await Promise.all([
    page.waitForURL('https://uat.spotman.co/#/zone/dashboard', { timeout: 15000 }),
    loginPage.login('Ra0@spplus.com', 'Hello@123'),
  ]);

  // Final URL check
  await expect(page).toHaveURL('https://uat.spotman.co/#/zone/dashboard');


// ... after login & URL assert
const closed = await closeReleaseNotesIfPresent(page);
if (closed) {
  console.log('Release Notes detected & closed');
} else {
  console.log('No Release Notes popup present');
}


});
