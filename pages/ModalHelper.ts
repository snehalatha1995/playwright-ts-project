// pages/ModalHelper.ts
import { Page } from '@playwright/test';

/**
 * Try to close the Spotman "Release Notes" dialog if present.
 * Returns true if it found & closed a dialog, false otherwise.
 */
export async function closeReleaseNotesIfPresent(page: Page, timeout = 5000): Promise<boolean> {
  // Primary selector: the icon <i> contains text "close" inside active v-dialog (matches your screenshot)
  const iconSelector = '.v-dialog.v-dialog--active i.v-icon:has-text("close")';
  const icon = page.locator(iconSelector).first();

  if ((await icon.count()) > 0 && await icon.isVisible().catch(() => false)) {
    try {
      await icon.click().catch(() => {});
      await page.locator('.v-dialog.v-dialog--active').waitFor({ state: 'detached', timeout }).catch(() => {});
      return true;
    } catch {
      // proceed to fallbacks
    }
  }

  // Fallback 1: Close button inside dialog
  const closeBtn = page.locator('.v-dialog.v-dialog--active button:has-text("Close")').first();
  if ((await closeBtn.count()) > 0 && await closeBtn.isVisible().catch(() => false)) {
    await closeBtn.click().catch(() => {});
    await page.locator('.v-dialog.v-dialog--active').waitFor({ state: 'detached', timeout }).catch(() => {});
    return true;
  }

  // Fallback 2: generic icon-button selectors used in Spotman
  const genericIconBtn = page.locator('.v-dialog.v-dialog--active .settings-nav-close, .v-dialog.v-dialog--active button.v-btn--icon').first();
  if ((await genericIconBtn.count()) > 0 && await genericIconBtn.isVisible().catch(() => false)) {
    await genericIconBtn.click().catch(() => {});
    await page.locator('.v-dialog.v-dialog--active').waitFor({ state: 'detached', timeout }).catch(() => {});
    return true;
  }

  // Final fallback: press Escape and check
  await page.keyboard.press('Escape').catch(() => {});
  const stillVisible = await page.locator('.v-dialog.v-dialog--active').isVisible().catch(() => false);
  return !stillVisible;
}
