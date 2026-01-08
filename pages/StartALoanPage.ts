import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class StartALoanPage {

    constructor(private page: Page) {}

    /** Page Elements */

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
    readonly createCustomerButton = this.page.getByRole('button', { name:  'Create new customer' });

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

    
    async createCustomer(quote: Quote) {

        await this.page.locator('#no-broker').check();
        // Wait for "Customer details" heading to ensure the page is loaded
        await expect(this.customerHeading).toBeVisible();

        // Select the "no broker" checkbox
        await this.page.locator('#no-broker').check();

        // Fill in customer details using the correct properties from the Quote object
        await this.firstnameInput.fill(quote.applicant.firstname);
        await this.lastnameInput.fill(quote.applicant.lastname);
        await this.dobInput.fill(quote.applicant.dob);
        await this.ssnInput.fill(quote.applicant.ssn);
        await this.phoneInput.fill(quote.applicant.phone);
        await this.emailInput.fill(quote.applicant.email);
        await this.addressInput.fill(quote.applicant.address?.firstline ?? '');
        await this.cityInput.fill(quote.applicant.address?.city ?? '');
        await this.stateInput.selectOption(quote.applicant.address?.state ?? '');
        await this.zipInput.fill(String(quote.applicant.address?.zipcode ?? ''));

        // Submit the form
        await this.createCustomerButton.click();

        // Wait for confirmation dialog and confirm
        await expect(this.page.getByRole('heading', { name: 'Are you sure?' })).toBeVisible();
        await this.page.getByTestId('pin-icon').click();

        // Validate successful creation
        await expect(this.page.getByRole('main')).toContainText('Customer succesfully created');
    }

  async startLoan(){
    await this.page.locator('#rootPortal').getByRole('button', { name: 'Start a loan' }).click();
    await expect(this.page.getByRole('button', { name: 'Step 1: Broker assignment' })).toBeVisible();
  }

  async checkRetail(){
    await this.page.getByRole('radio', { name: 'Retail' }).check();
    await this.page.getByRole('radio', { name: 'No', exact: true }).check();
    await expect(this.page.getByRole('heading', { name: 'Customer details' })).toBeVisible();
  }


async createNewEntity(quote: Quote){
    await this.entityRadio.check();
    await expect(this.entityDetailsHeading).toBeVisible();
    
    await this.entityNameInput.fill('testentity');
    await this.companyTypeSelect.selectOption('General Partnership');
    await this.businessEINInput.fill('34-75636363');
    await expect(this.californiaCheckbox).toBeVisible();
    await this.californiaCheckbox.check();
    await expect(this.floridaCheckbox).toBeVisible();
    await this.floridaCheckbox.check();
    await this.createNewEntityButton.click();
    await expect(this.mainPage).toContainText('Successfully created entity');
  }
  
  async selectLoanOfficer() {
    await this.page.getByRole('button', { name: 'Select LO' }).click();
    // await expect(this.page.getByRole('row', { name: 'Name Email' })).toBeVisible();
  }

await page.getByTestId('Ruben-Ribik005Wr000004OkXdIAK').check();
await page.getByRole('button', { name: 'Select', exact: true }).click();
// await expect(page.getByRole('button', { name: 'Change' })).toBeVisible();

await page.getByRole('radio', { name: 'Create new' }).check();
// await expect(page.getByRole('heading', { name: 'Opportunity details' })).toBeVisible();

await page.locator('input[name="opportunity-name"]').click();
await page.locator('input[name="opportunity-name"]').fill('test opp one');
await page.getByRole('button', { name: 'Create New Opportunity' }).click();
await page.getByRole('textbox', { name: 'Quote name' }).click();
await page.getByRole('textbox', { name: 'Quote name' }).fill('record quote one');
await page.locator('select[name="loanProduct"]').selectOption('FixNFlip');
await page.locator('select[name="loanPurpose"]').selectOption('Purchase');
await page.locator('select[name="propertyType"]').selectOption('SFR');
await page.locator('input[name="propertyAddress"]').click();
await page.locator('input[name="propertyAddress"]').fill('test');
await page.locator('#m-loan-summary-short-term__form__field--city').click();
await page.locator('#m-loan-summary-short-term__form__field--city').fill('city');
await page.locator('#m-loan-summary-short-term__form__field--state').selectOption('CA');
await page.getByRole('spinbutton', { name: 'Zip code' }).click();
await page.getByRole('spinbutton', { name: 'Zip code' }).fill('12322');
await page.getByPlaceholder('Enter number').click();
await page.getByPlaceholder('Enter number').fill('700');
await page.locator('input[name="combinedLiquidity"]').click();
await page.locator('input[name="combinedLiquidity"]').fill('$100,0000');
await page.locator('select[name="borrowerTier"]').selectOption('3');
await page.locator('select[name="channel"]').selectOption('Standard Retail');
await page.locator('select[name="guaranty"]').selectOption('Full Recourse');
await page.locator('select[name="loanTerm"]').selectOption('19');
await page.locator('input[name="appraisalFee"]').click();
await page.locator('input[name="appraisalFee"]').fill('$1200');
await page.locator('section').filter({ hasText: 'You need to choose one of our' }).nth(2).click();
await page.locator('input[name="targetCloseDate"]').fill('2026-01-10');
await page.locator('input[name="totalPurchasePrice"]').click();
await page.locator('input[name="totalPurchasePrice"]').fill('$50,0000');
await page.locator('input[name="lesserOfLotOrPurchase"]').click();
await page.locator('input[name="lesserOfLotOrPurchase"]').fill('$50,0000');
await page.locator('input[name="rehabConBudget"]').click();
await page.locator('input[name="rehabConBudget"]').fill('$2,0000');
await page.locator('input[name="afterCompletedVal"]').click();
await page.locator('input[name="afterCompletedVal"]').fill('$70,0000');
await page.getByPlaceholder('Enter value', { exact: true }).click();
await page.getByPlaceholder('Enter value', { exact: true }).fill('1');
await page.getByRole('button', { name: 'Calculate' }).click();
// await expect(page.getByRole('heading', { name: 'Calculation summary' })).toBeVisible();

await page.getByRole('button', { name: 'Assign members', exact: true }).click();
// await expect(page.getByRole('heading', { name: 'View members' })).toBeVisible();

await page.getByTestId('assign-members').click();
// await expect(page.getByRole('heading', { name: 'Assign members' })).toBeVisible();

await page.getByTestId('Sergey Volokhov60qbDEgi7sVYnGRIVWK7YkgLmJf2').check();
await page.getByRole('button', { name: 'Assign', exact: true }).click();
// await expect(page.getByRole('heading', { name: 'View members' })).toBeVisible();

await page.locator('section').filter({ hasText: 'View membersHere’s a list of' }).getByTestId('closeIcon').click();
await page.getByRole('button', { name: 'Start a loan' }).click();
await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/loans/ZibPs9Sh9Xw2lhJpf3tq');
// await expect(page.getByRole('link', { name: 'Overview' })).toBeVisible();
