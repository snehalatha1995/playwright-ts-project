import { Page, expect } from '@playwright/test';
import { closeReleaseNotesIfPresent } from './ModalHelper';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://uat.spotman.co/#/login');
  }

  async login(email: string, password: string) {
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.getByText('Log in').click();
  }

  async closeReleaseNotesIfPresent(timeout = 5000) {
  return closeReleaseNotesIfPresent(this.page, timeout);
}

}
