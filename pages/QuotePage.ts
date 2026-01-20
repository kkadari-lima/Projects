import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class QuotePage {
  constructor(private page: Page) {}
  
    /** Page Elements */
  readonly quoteButton = this.page.getByRole('button', { name: 'Start a quote' });

  //Salesforce Information - Customer details section
  readonly selectButton = this.page.getByRole('button', { name: 'Select' });
  readonly createNewButton = this.page.getByRole('radio', { name: 'Create new' });
  readonly firstNameInput = this.page.getByRole('textbox', { name: 'First name' });
  readonly lastNameInput = this.page.getByRole('textbox', { name: 'Last name' });
  readonly emailInput = this.page.getByRole('textbox', { name: 'Email' });
  readonly createButton = this.page.getByRole('button', { name: 'Create' });

  //Loan Summary section
  readonly quoteNameInput = this.page.getByRole('textbox', { name: 'Quote name' });
  readonly loanProductSelect = this.page.locator('select[name="loanProduct"]');
  readonly loanPurposeSelect = this.page.locator('select[name="loanPurpose"]');
  readonly propertyTypeSelect = this.page.locator('select[name="propertyType"]');
  readonly propertyAddressInput = this.page.locator('input[name="propertyAddress"]');
  readonly cityInput = this.page.getByRole('textbox', { name: 'City' });
  readonly stateSelect = this.page.getByLabel('State', { exact: true });
  readonly zipCodeInput = this.page.getByRole('spinbutton', { name: 'Zip code' });

  //Borrower Information section
  readonly primaryGuarantorInput = this.page.locator('input[name="primaryGuarantor"]');
  readonly borrowingEntityInput = this.page.locator('input[name="borrowingEntity"]');
  readonly combinedLiquidityInput = this.page.locator('input[name="combinedLiquidity"]');
  readonly borrowerTierSelect = this.page.locator('select[name="borrowerTier"]');
  readonly FICOScore = this.page.getByPlaceholder('Enter number');

  //Loan terms section
  readonly channelSelect = this.page.locator('select[name="channel"]');
  readonly guarantySelect = this.page.locator('select[name="guaranty"]');
  readonly loanTermSelect = this.page.locator('select[name="loanTerm"]');
  readonly appraisalFeeInput = this.page.locator('input[name="appraisalFee"]');

  //Deal Terms section
  readonly targetCloseDateInput = this.page.locator('input[name="targetCloseDate"]');
  readonly totalPurchasePriceInput = this.page.locator('input[name="totalPurchasePrice"]');
  readonly lesserOfLotOrPurchaseInput = this.page.locator('input[name="lesserOfLotOrPurchase"]');
  readonly rehabConBudgetInput = this.page.locator('input[name="rehabConBudget"]');
  readonly afterCompletedValInput = this.page.locator('input[name="afterCompletedVal"]');
  readonly enterValueInput = this.page.getByPlaceholder('Enter value', { exact: true });
  readonly existingDebtAmountInput = this.page.locator('input[name="payoff"]')
  //await page.locator('select[name="existingDebtStatus"]').selectOption('FreeClear');

  // Opportunity details section
  readonly selectOppButton = this.page.getByRole('button', { name: 'Select', exact: true });
  readonly createNewOppButton = this.page.getByRole('radio', { name: 'Create new' });
  readonly opportunityNameInput = this.page.locator('input[name="opportunity-name"]');
  readonly createOppButton = this.page.getByRole('button', { name: 'Create' });

// Salesforce Information - Select LO section
  readonly selectLOButton = this.page.getByRole('button', { name: 'Select LO' });
  readonly createNewLOButton = this.page.getByRole('radio', { name: 'Create new' });
  readonly LONameInput = this.page.locator('input[name="LO-name"]');
  readonly createLOButton = this.page.getByRole('button', { name: 'Create' });

  readonly calculateButton = this.page.getByRole('button', { name: 'Calculate' });
  readonly generatePDFButton = this.page.getByRole('button', { name: 'Generate PDF' });
  readonly internalPDFButton = this.page.getByRole('menuitem', { name: 'Internal PDF' });
  readonly startLoanButton = this.page.getByRole('button', { name: 'Start a loan' });
  readonly customerPDFMenuItem = this.page.getByRole('menuitem', { name: 'Customer PDF' });
  readonly internalPDFMenuItem = this.page.getByRole('menuitem', { name: 'Internal PDF' });
  readonly whitelabelPDFMenuItem = this.page.getByRole('menuitem', { name: 'WhiteLabel PDF' });
  


  /** Page Methods **/

  async selectLO(loTestId?: string) {
    await this.selectButton.first().click();
    if (loTestId) {
      // Select existing LO by test ID
      await this.page.getByTestId(loTestId).check();
      await this.page.locator('#rootPortal').getByRole('button', { name: 'Select', exact: true }).click();

    } else {
      // Create new LO
      await this.selectLOButton.click();
      await this.createNewLOButton.check();
      await this.LONameInput.fill('test LO one');
      await this.createLOButton.click();
    }
  }

  async createOpportunity(oppName:string){
    await this.selectOppButton.click();
    await this.createNewOppButton.click(); 
    await this.opportunityNameInput.fill(oppName);
    await this.createOppButton.click();
  }

  async createCustomer(firstname:string, lastname:string, email:string){
    await this.selectButton.first().click();
    await this.createNewButton.check();
    await this.firstNameInput.fill(firstname);
    await this.lastNameInput.fill(lastname);
    await this.emailInput.fill(email);
    await this.createButton.click();
    await expect(this.page.getByRole('button', { name: `${firstname} ${lastname}` })).toBeVisible();
  }

  async fillLoanSummarysection(quote: Quote){
    await this.quoteNameInput.fill(quote.quoteName);
    await this.loanProductSelect.selectOption(quote.loanProduct);
    await this.loanPurposeSelect.selectOption(quote.loanPurpose);
    await this.propertyTypeSelect.selectOption(quote.propertyType);
    await this.propertyAddressInput.fill(quote.propertyDetails.address);
    await this.cityInput.fill(quote.propertyDetails.city);
    await this.stateSelect.selectOption(quote.propertyDetails.state.toString());
    await this.zipCodeInput.fill(quote.propertyDetails.zipCode.toString());
  }

  async fillBorrowerInfoSection(quote: Quote){
    await this.primaryGuarantorInput.fill(quote.borrower.name);
    await this.borrowingEntityInput.fill(quote.borrower.entityName);
    await this.FICOScore.fill(quote.borrower.ficoScore.toString());
    await this.combinedLiquidityInput.fill(quote.borrower.combinedLiquidity);
    await this.borrowerTierSelect.selectOption(String(quote.borrower.tier));
  }

  async fillDealTermsSection(quote: Quote){
    await this.targetCloseDateInput.fill(quote.dealTerms.targetCloseDate);
    if(quote.loanPurpose == 'Purchase'){

      await this.totalPurchasePriceInput.fill(quote.dealTerms.totalPurchasePrice);
    }
    await this.lesserOfLotOrPurchaseInput.fill(quote.dealTerms.lesserOfLotOrPurchase);
    if(quote.loanProduct != 'BridgePlus'){
      await this.rehabConBudgetInput.fill(quote.dealTerms.rehabConBudget);
      await this.afterCompletedValInput.fill(quote.dealTerms.afterCompletedVal);
    }
    if(quote.loanProduct == 'New Construction'){
      await this.existingDebtAmountInput.fill(quote.dealTerms.existingDebtAmount);
    }

    await this.enterValueInput.fill(quote.dealTerms.noofProperties.toString());
  }

  async fillloanTermsSection(quote: Quote){
    await this.channelSelect.selectOption(quote.loanTerms.channel);
    await this.guarantySelect.selectOption(quote.loanTerms.guaranty);
    await this.loanTermSelect.selectOption(quote.loanTerms.loanTerm.toString());
    await this.appraisalFeeInput.fill(quote.loanTerms.appraisalFee);
  }

  async fillQuoteDetails(quote: Quote){
    await this.fillLoanSummarysection(quote);
    await this.fillBorrowerInfoSection(quote);
    await this.fillDealTermsSection(quote);
    await this.fillloanTermsSection(quote);
    await this.calculateButton.click();
    await expect(this.generatePDFButton).toBeVisible();
    await this.generatePDFButton.click();
    await expect(this.internalPDFMenuItem).toBeVisible();
    await this.internalPDFButton.click();
    await expect(this.startLoanButton).toBeVisible({ timeout: 10000 });
    await this.startLoanButton.click();
  }
}





