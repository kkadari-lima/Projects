import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class ContactsPage {
  constructor(private page: Page) {}
  readonly companyCompanyNameInput = this.page.locator('input[name="companyCompanyName"]');
  readonly companyContactNameInput = this.page.locator('input[name="companyContactName"]');
  readonly companyPhoneNumberInput = this.page.locator('input[name="companyPhoneNumber"]');
  readonly companyEmailInput = this.page.locator('input[name="companyEmail"]');
  readonly insuranceCompanyNameInput = this.page.locator('input[name="insuranceCompanyName"]');
  readonly insuranceContactNameInput = this.page.locator('input[name="insuranceContactName"]');
  readonly insurancePhoneNumberInput = this.page.locator('input[name="insurancePhoneNumber"]');
  readonly insuranceEmailInput = this.page.locator('input[name="insuranceEmail"]');
  readonly accessContactNameInput = this.page.getByRole('textbox', { name: 'Contact name' });
  readonly accessPhoneNumberInput = this.page.getByRole('textbox', { name: 'Phone number' });
  readonly accessEmailInput = this.page.getByRole('textbox', { name: 'Email' });
  readonly nextStepButton = this.page.getByRole('button', { name: 'Next Step' });
  readonly primarySponsorButton = this.page.getByRole('button', { name: 'Primary Sponsor' });

  async fillCompanyContactInfo(quote: Quote) {
    await this.companyCompanyNameInput.clear();
    await this.companyCompanyNameInput.pressSequentially(quote.contactCompany.companyName, { delay: 100 });
    await this.companyContactNameInput.clear();
    await this.companyContactNameInput.pressSequentially(quote.contactCompany.companyContactName, { delay: 100 });
    await this.companyPhoneNumberInput.clear();
    await this.companyPhoneNumberInput.pressSequentially(quote.contactCompany.companyPhoneNumber, { delay: 100 });
    await this.companyEmailInput.clear();
    await this.companyEmailInput.pressSequentially(quote.contactCompany.companyEmail, { delay: 100 });
  }

  async fillInsuranceContactInfo(quote: Quote) {
    await this.insuranceCompanyNameInput.clear();
    await this.insuranceCompanyNameInput.pressSequentially(quote.insuranceCompany.companyName, { delay: 100 });
    await this.insuranceContactNameInput.clear();
    await this.insuranceContactNameInput.pressSequentially(quote.insuranceCompany.companyContactName, { delay: 100 });
    await this.insurancePhoneNumberInput.clear();
    await this.insurancePhoneNumberInput.pressSequentially(quote.insuranceCompany.companyPhoneNumber, { delay: 100 });
    await this.insuranceEmailInput.clear();
    await this.insuranceEmailInput.pressSequentially(quote.insuranceCompany.companyEmail, { delay: 100 });
  }
  async fillAccessContactInfo(quote: Quote) {
    await this.accessContactNameInput.clear();
    await this.accessContactNameInput.pressSequentially(quote.accessContact.contactName, { delay: 100 });
    await this.accessPhoneNumberInput.clear();
    await this.accessPhoneNumberInput.pressSequentially(quote.accessContact.contactPhoneNumber, { delay: 100 });
    await this.accessEmailInput.clear();
    await this.accessEmailInput.pressSequentially(quote.accessContact.contactEmail, { delay: 100 });
  }

  async clickNextStep() {
    await this.nextStepButton.click();
    await expect(this.primarySponsorButton).toBeVisible({ timeout: 60000 });
    await expect(this.primarySponsorButton).toBeVisible();
  }

  async fillinContactsPageAndGotoApplicationAndAuthorisationPage(quote: Quote) {
    await this.fillCompanyContactInfo(quote);
    await this.page.waitForTimeout(10000);
    await this.fillInsuranceContactInfo(quote);
    await this.page.waitForTimeout(10000);
    await this.fillAccessContactInfo(quote);
    await this.page.waitForTimeout(10000);
    await this.clickNextStep();
  }


}