import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class ApplicationAndAuthorisationPage {

    constructor(private page: Page) {}

    /** Page Elements */
    readonly creditScore = this.page.getByRole('spinbutton', { name: 'Estimated credit score' })
    // Define page element getters as class properties
    readonly convictionIndicatorNo = this.page.getByTestId('convictionIndicatorNo');
    readonly outstandingLawsuitsIndicatorNo = this.page.getByTestId('outstandingLawsuitsIndicatorNo');
    readonly outstandingJudgmentsIndicatorNo = this.page.getByTestId('outstandingJudgmentsIndicatorNo');
    readonly bankruptcyIndicatorNo = this.page.getByTestId('bankruptcyIndicatorNo');
    readonly foreclosureIndicatorNo = this.page.getByTestId('foreclosureIndicatorNo');
    readonly mortgageDelinquentIndicatorNo = this.page.getByTestId('mortgageDelinquentIndicatorNo');
    readonly inputPercentage = this.page.locator('[data-testid^="input-percentage-"]');
   readonly nextButton = this.page.getByRole('button', { name: 'Next Step' })

    async fillEstimatedCreditScoreAndIndicators(quote: Quote) {
        await this.creditScore.fill(String(quote.borrower.ficoScore));
        // await expect(this.page.getByRole('link', { name: 'Quote Completed' })).toBeVisible();

        await this.convictionIndicatorNo.check();
        await this.outstandingLawsuitsIndicatorNo.check();
        await this.outstandingJudgmentsIndicatorNo.check();
        await this.bankruptcyIndicatorNo.check();
        await this.foreclosureIndicatorNo.check();
        await this.mortgageDelinquentIndicatorNo.check();
        await this.inputPercentage.fill('5%1');
    // await expect(page.getByRole('row', { name: '*cash, stocks, bonds, 401k,' })).toBeVisible();
    }

    async clickNextStep() {
        //await this.page.waitForLoadState('networkidle', { timeout: 20_000 });
        await this.nextButton.click();
        await expect(this.page.getByRole('link', { name: 'Application & Authorization' })).toBeVisible();
    }

    async fillInAuthorisationPageAndGotoNextPage(quote: Quote){
        await this.fillEstimatedCreditScoreAndIndicators(quote);
        await this.clickNextStep();
    }
}