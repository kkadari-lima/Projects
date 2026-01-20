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
    await this.companyCompanyNameInput.fill(quote.contactCompany.companyName);
    await this.companyContactNameInput.fill(quote.contactCompany.companyContactName);
    await this.companyPhoneNumberInput.fill(quote.contactCompany.companyPhoneNumber);
    await this.companyEmailInput.fill(quote.contactCompany.companyEmail);
  }

  async fillInsuranceContactInfo(quote: Quote) {
    await this.insuranceCompanyNameInput.fill(quote.insuranceCompany.companyName);
    await this.insuranceContactNameInput.fill(quote.insuranceCompany.companyContactName);
    await this.insurancePhoneNumberInput.fill(quote.insuranceCompany.companyPhoneNumber);
    await this.insuranceEmailInput.fill(quote.insuranceCompany.companyEmail);
  }
  async fillAccessContactInfo(quote: Quote) {
    await this.accessContactNameInput.fill(quote.accessContact.contactName);
    await this.accessPhoneNumberInput.fill(quote.accessContact.contactPhoneNumber);
    await this.accessEmailInput.fill(quote.accessContact.contactEmail);
  }

  async clickNextStep() {
    await this.nextStepButton.click();
    await expect(this.primarySponsorButton).toBeVisible();
  }

  async fillinContactsPageAndGotoApplicationAndAuthorisationPage(quote: Quote) {
    await this.fillCompanyContactInfo(quote);
    await this.fillInsuranceContactInfo(quote);
    await this.fillAccessContactInfo(quote);
    await this.clickNextStep();
  }


}