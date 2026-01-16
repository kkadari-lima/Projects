import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class AppraisalPage {
  constructor(private page: Page) {}

    readonly appraisalButton = this.page.getByRole('button', { name: 'Add appraisal fee to payment' });
    readonly purposeOfPaymentRow = this.page.getByRole('row', { name: 'Purpose of payment Payment' });
    readonly someoneElseRadio = this.page.getByRole('radio', { name: 'Someone else' });
    readonly firstNameTextbox = this.page.getByRole('textbox', { name: 'First name' });
    readonly lastNameTextbox = this.page.getByRole('textbox', { name: 'Last name' });
    readonly emailAddressTextbox = this.page.getByRole('textbox', { name: 'Email address' });
    readonly sendPaymentLinkButton = this.page.getByRole('button', { name: 'Send payment link' });

    async fillAppraisalForm() {
      await this.appraisalButton.click();
      await expect(this.purposeOfPaymentRow).toBeVisible();
      await this.someoneElseRadio.check();
      await this.firstNameTextbox.fill('kam');
      await this.lastNameTextbox.fill('test');
      await this.emailAddressTextbox.fill('kam@test.com');
      await this.sendPaymentLinkButton.click();
  }
}