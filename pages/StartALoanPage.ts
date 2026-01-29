import { expect, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';
import { QuotePage } from './QuotePage';
import { escapeRegExp } from '../testdata/utilities';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class StartALoanPage {

  constructor(private page: Page) { }

  /** Page Elements */
  // Customer search

  readonly customerYesRadio = this.page.locator('#yes');
  readonly customerNoRadio = this.page.locator('#no');
  readonly selectButton = this.page.getByRole('button', { name: 'Select', exact: true });
  readonly customerRow = this.page.getByRole('row', { name: 'Customer name Email' });
  readonly customerSearchbox = this.page.getByRole('searchbox', { name: 'Search in the list of' });
  readonly customerTable = this.page.getByTestId('m-list-of-customers__form__table');
  readonly cancelButton = this.page.getByRole('button', { name: 'Cancel' });
  readonly selectCustomerButton = this.page.locator('#rootPortal').getByRole('button', { name: 'Select', exact: true })

  //Customer details
  readonly firstnameInput = this.page.getByRole('textbox', { name: 'First name' })
  readonly lastnameInput = this.page.getByRole('textbox', { name: 'Last name' })
  readonly customerHeading = this.page.getByRole('heading', { name: 'Customer details' });
  readonly dobInput = this.page.getByRole('textbox', { name: 'Date of birth' });
  readonly ssnInput = this.page.getByRole('textbox', { name: 'Social security number' });
  readonly phoneInput = this.page.getByRole('textbox', { name: 'Phone number' });
  readonly emailInput = this.page.getByRole('textbox', { name: 'Email' });
  readonly addressInput = this.page.getByRole('textbox', { name: 'Street address' });
  readonly cityInput = this.page.locator('#o-new-loan-customer-details__form__city');
  readonly stateInput = this.page.locator('#o-new-loan-customer-details__form__state');
  readonly zipInput = this.page.getByRole('spinbutton', { name: 'Zipcode' });
  readonly createCustomerButton = this.page.getByRole('button', { name: 'Create new customer' });
  readonly searchRow = this.customerTable.locator('tr, [role="row"], div');

  // Entity details
  readonly entityRadio = this.page.getByRole('radio', { name: 'I know which entity I want to' });
  readonly entityDetailsHeading = this.page.getByRole('heading', { name: 'Entity details' });
  readonly entityNameInput = this.page.getByRole('textbox', { name: 'Borrowing entity name' });
  readonly businessEINInput = this.page.getByRole('textbox', { name: 'Business EIN' });
  readonly registeredStateInput = this.page.getByRole('textbox', { name: 'Registered to do business in' });
  readonly companyTypeSelect = this.page.getByLabel('Company type');
  readonly californiaCheckbox = this.page.getByRole('checkbox', { name: 'California' });
  readonly floridaCheckbox = this.page.getByRole('checkbox', { name: 'Florida' });
  readonly createNewEntityButton = this.page.getByTestId('createNewEntity-button');
  readonly mainPage = this.page.getByRole('main');

  //Quote - Borrower & Loan Summary
  readonly quoteNameInput = this.page.getByRole('textbox', { name: 'Quote name' });
  readonly loanProductSelect = this.page.locator('select[name="loanProduct"]');
  readonly loanPurposeSelect = this.page.locator('select[name="loanPurpose"]');
  readonly propertyTypeSelect = this.page.locator('select[name="propertyType"]');
  readonly propertyAddressInput = this.page.locator('input[name="propertyAddress"]');
  readonly cityQuoteInput = this.page.locator('#m-loan-summary-short-term__form__field--city');
  readonly stateSelect = this.page.locator('#m-loan-summary-short-term__form__field--state');
  readonly zipCodeInput = this.page.getByRole('spinbutton', { name: 'Zip code' });
  readonly loanNumberInput = this.page.getByPlaceholder('Enter number');
  readonly combinedLiquidityInput = this.page.locator('input[name="combinedLiquidity"]');
  readonly borrowerTierSelect = this.page.locator('select[name="borrowerTier"]');



  async waitForSelectForCustomerReady() {
    await expect(this.selectCustomerButton).toBeVisible();
    await expect(this.selectCustomerButton).toBeEnabled();
  }


  async searchAndSelectCustomer(quote: Quote) {
    let customerName = quote.customer.firstname + ' ' + quote.customer.lastname;
    await this.customerYesRadio.check();
    await this.selectButton.click();
    await this.customerSearchbox.fill(customerName);
    await this.customerSearchbox.press('Enter');
    const row = this.searchRow.filter({ hasText: new RegExp(customerName, 'i') });
    //customerName = String(row.first().textContent());
    await expect.soft(row.first()).toBeVisible({ timeout: 20_000 });

    if(await row.count() > 0){
      try{
        await row.first().scrollIntoViewIfNeeded();
        const form = this.page.locator('.m-list-of-customers__form');
        const radios = form.getByRole('radio');
        await radios.first().click();
        await this.selectCustomerButton.click();
        await expect(this.page.getByText('Customer succesfully pulled')).toBeVisible();

        //Two buttons to go to Entity details
        await this.entityRadio.check();
        await this.page.getByTestId('button-no').check();
      } catch {
        await this.cancelButton.click();
        await this.createCustomer(quote);
      }
    }else{
      await this.cancelButton.click();
      await this.createCustomer(quote);
    }
  
      //One button to go to Entity details.
      await this.entityRadio.check();

  }


  async createCustomer(quote: Quote) {

    await this.customerNoRadio.check();
    await this.page.locator('#no-broker').check();
    // Wait for "Customer details" heading to ensure the page is loaded
    await expect(this.customerHeading).toBeVisible();

    // Fill in customer details using the correct properties from the Quote object
    await this.firstnameInput.fill(quote.customer.firstname);
    await this.lastnameInput.fill(quote.customer.lastname);
    await this.dobInput.fill(quote.customer.dob);
    await this.ssnInput.fill(quote.customer.ssn);
    await this.phoneInput.pressSequentially(quote.customer.phone, { delay: 20 });
    await this.emailInput.fill(quote.customer.email);
    await this.addressInput.fill(quote.customer.firstline);
    await this.cityInput.fill(quote.customer.city);
    await this.stateInput.selectOption(quote.customer.state);
    await this.zipInput.fill(String(quote.customer.zipcode));

    // Submit the form
    await this.createCustomerButton.click();

    // Wait for confirmation dialog and confirm
    await expect(this.page.getByRole('heading', { name: 'Are you sure?' })).toBeVisible();
    await this.page.getByTestId('pin-icon').click();

    // Validate successful creation
    await expect(this.page.getByRole('main')).toContainText('Customer succesfully created');
  }

  async startLoan() {
    await this.page.getByRole('button', { name: 'Start a loan' }).click();
    await expect(this.page.getByRole('button', { name: 'Step 1: Broker assignment' })).toBeVisible();
  }

  async checkRetail() {
    await this.page.getByRole('radio', { name: 'Retail' }).check();
    await this.page.getByRole('radio', { name: 'No', exact: true }).check();
    await expect(this.page.getByRole('heading', { name: 'Customer details' })).toBeVisible();
  }

  //limitation: always selects the california and florida states for business entity
  async createNewEntity(quote: Quote) {
    await expect(this.entityDetailsHeading).toBeVisible();

    await this.entityNameInput.fill(quote.entity.entity);
    await this.companyTypeSelect.selectOption(quote.entity.companytype);
    await this.businessEINInput.fill(quote.entity.ein);
    await this.registeredStateInput.click();
    await expect(this.californiaCheckbox).toBeVisible();
    await this.californiaCheckbox.check();
    await expect(this.floridaCheckbox).toBeVisible();
    await this.floridaCheckbox.check();
    await this.createNewEntityButton.click();
    await expect(this.mainPage).toContainText('Successfully created entity');
  }

  async selectLoanOfficer() {
    await this.page.getByRole('button', { name: 'Select LO' }).click();

    await expect(this.page.getByRole('row', { name: 'Name Email' })).toBeVisible();
    await this.page.getByTestId('Ruben-Ribik005Wr000004OkXdIAK').check();
    await this.page.getByRole('button', { name: 'Select', exact: true }).click();
    await expect(this.mainPage).toContainText('Loan Officer succesfully pulled');

  }
  async createOpportunity(quote: Quote) {
    await this.page.getByRole('radio', { name: 'Create new' }).check();
    const oppName = `Opp-${quote.quoteName}`;
    //new QuotePage(this.page).createOpportunity(oppName);
    await expect(this.page.getByRole('heading', { name: 'Opportunity details' })).toBeVisible();
    await this.page.locator('input[name="opportunity-name"]').click();
    await this.page.locator('input[name="opportunity-name"]').fill(oppName);
    await this.page.getByRole('button', { name: 'Create New Opportunity' }).click();
    await expect(this.page.getByRole('main')).toContainText('Opportunity succesfully created');
  }



  async fillinBorrower(quote: Quote) {

    await this.quoteNameInput.fill(quote.quoteName);
    await this.loanProductSelect.selectOption(quote.loanProduct);
    await this.loanPurposeSelect.selectOption(quote.loanPurpose);
    await this.propertyTypeSelect.selectOption(quote.propertyType);
    await this.propertyAddressInput.fill(quote.propertyDetails.address);
    await this.cityQuoteInput.fill(quote.propertyDetails.city);
    await this.stateSelect.selectOption(quote.propertyDetails.state);
    await this.zipCodeInput.fill(String(quote.propertyDetails.zipCode));
    await this.loanNumberInput.fill(quote.borrower.ficoScore.toString());
    await this.combinedLiquidityInput.fill(quote.borrower.combinedLiquidity);
    await this.borrowerTierSelect.selectOption(String(quote.borrower.tier));

  }

  async fillinLoanTerms(quote: Quote) {
    await new QuotePage(this.page).fillloanTermsSection(quote);

    /*
      await this.page.locator('select[name="channel"]').selectOption('Standard Retail');
      await this.page.locator('select[name="guaranty"]').selectOption('Full Recourse');
      await this.page.locator('select[name="loanTerm"]').selectOption('19');
      await this.page.locator('input[name="appraisalFee"]').fill('$1200');
      */
  }

  async fillinDealTerms(quote: Quote) {
    await new QuotePage(this.page).fillDealTermsSection(quote);
    /*
      await this.page.locator('section').filter({ hasText: 'You need to choose one of our' }).nth(2).click();
      await this.page.locator('input[name="targetCloseDate"]').fill('2026-01-10');
      await this.page.locator('input[name="totalPurchasePrice"]').fill('$50,0000');
      await this.page.locator('input[name="lesserOfLotOrPurchase"]').fill('$50,0000');
      await this.page.locator('input[name="rehabConBudget"]').fill('$2,0000');
      await this.page.locator('input[name="afterCompletedVal"]').fill('$70,0000');
      await this.page.getByPlaceholder('Enter value', { exact: true }).fill('1');
      */
  }

  async calculateQuote() {
    await this.page.getByRole('button', { name: 'Calculate' }).click();
    await expect(this.page.getByRole('heading', { name: 'Calculation summary' })).toBeVisible();

  }

  async assignMembers() {
    await this.page.getByRole('button', { name: 'Assign members', exact: true }).click();
    await expect(this.page.getByRole('heading', { name: 'View members' })).toBeVisible();

    await this.page.getByTestId('assign-members').click();
   await expect(this.page.getByRole('heading', { name: 'Assign members' })).toBeVisible();

    await this.page.getByTestId('Sergey Volokhov60qbDEgi7sVYnGRIVWK7YkgLmJf2').check();
    await this.page.getByRole('button', { name: 'Assign', exact: true }).click();
   await expect(this.page.getByRole('heading', { name: 'View members' })).toBeVisible();

    await this.page.locator('section').filter({ hasText: 'View membersHere’s a list of' }).getByTestId('closeIcon').click();

  }

  async fillLoanDetails(quote: Quote) {
    await this.fillinBorrower(quote);
    await this.fillinDealTerms(quote);
    await this.fillinLoanTerms(quote);
    //await this.page.pause();
    await this.calculateQuote();
    await this.assignMembers();
    await this.startNewLoan();
  }


  async startNewLoan() {
    await this.page.getByRole('button', { name: 'Start a loan' }).click();
    //await this.page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/loans/ZibPs9Sh9Xw2lhJpf3tq');
    await expect(this.page.getByRole('link', { name: 'Overview' })).toBeVisible();

  }

  async startNewLoanApplication(quote: Quote) {
    await this.startLoan();
    await this.checkRetail();
    await this.searchAndSelectCustomer(quote);
    await this.createNewEntity(quote);
    await this.selectLoanOfficer();
    await this.createOpportunity(quote);
    await this.fillLoanDetails(quote);

  }

}