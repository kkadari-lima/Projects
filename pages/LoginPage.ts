import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class LoginPage {
  constructor(private page: Page) {}

  readonly emailInput = this.page.getByRole('textbox', { name: 'Enter email address' });
  readonly passwordInput = this.page.getByRole('textbox', { name: 'Enter password' });
  readonly loginButton = this.page.getByRole('button', { name: 'Log in' });


  async navigate(url?: string) {
    const loginUrl = url || process.env.URL || 'https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/auth?callbackUrl=https%3A%2F%2Fretail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net';
    await this.page.goto(loginUrl);
  } 

  async login(email: string, password: string, loginUrl?: string) {
    await this.navigate(loginUrl);
    // Click on the login section (needed for some UI flows)
    await this.page.locator('section').nth(2).click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    
    await Promise.all([
      this.page.waitForLoadState('domcontentloaded'),
      this.loginButton.click(),
    ]);
    await expect(this.page.locator('#basic-info--user-role')).toContainText('Production Coordinator');
   // await this.loginButton.click();
    // Wait for navigation after login
   // await this.page.waitForLoadState('networkidle', { timeout: 100000 });
  }
}