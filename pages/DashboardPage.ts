import { expect, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class DashboardPage {

  constructor(private page: Page) { }

 
  async searchLoan(quoteName: string) {
    await this.page.getByRole('button', { name: 'Loans', exact: true }).click();
    await expect(this.page.getByRole('row', { name: new RegExp(`^${quoteName}`) })).toBeVisible();

    await this.page.getByRole('link', { name: new RegExp(`^${quoteName}`) }).click();
    await expect(this.page.getByRole('link', { name: 'Overview' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Open Application' }).click();
    await expect(this.page.getByRole('link', { name: 'Quote Completed' })).toBeVisible();

    //await this.page.getByRole('heading', { name: 'Documents upload' }).click();
  }
}