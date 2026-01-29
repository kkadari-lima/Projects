import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class ApplicationPage {
  constructor(private page: Page) {}

  readonly openApplicationButton = this.page.getByRole('button', { name: 'Open Application' });
  readonly exitStrategySelect = this.page.getByLabel('Exit strategy');
  readonly propertyTypeWillChangeNo = this.page.locator('#propertyTypeWillChangeNo');
  readonly isPropertyRequireAnyZoningChangesNo = this.page.locator('#isPropertyRequireAnyZoningChangesNo');
  readonly subdivideOrPartialReleasesNo = this.page.locator('#subdivideOrPartialReleasesNo');
  readonly removeTwoOrMoreLoadBearingWallsNo = this.page.locator('#removeTwoOrMoreLoadBearingWallsNo');
  readonly addingLivableSquareFootageNo = this.page.locator('#addingLivableSquareFootageNo');
  readonly expandingTheBuildingEnvelopeNo = this.page.locator('#expandingTheBuildingEnvelopeNo');
  readonly anticipatedCompletionSelect = this.page.getByLabel('Anticipated completion');
  readonly nextStepButton = this.page.getByRole('button', { name: 'Next Step' });
  readonly applicationCompletedLink = this.page.getByRole('link', { name: 'Application Completed' });

  //Exit strategy is always Sell and Completion to < 13 months, all questions to no
  //Fills the application and clicks Next button
  async openAndFillInitialApplication(quote: Quote) {
    await this.openApplicationButton.click();
    await this.exitStrategySelect.selectOption('Sell');
    if (quote.loanProduct === 'New Construction') {
      await this.page.getByLabel('Development strategy').selectOption('rebuild');
      await this.page.getByLabel('Lot status').selectOption('purchasing');
      //await this.page.getByLabel('Anticipated completion').selectOption('Less than 13 Months');
    }
    await this.propertyTypeWillChangeNo.check();
    await this.page.waitForTimeout(1000);
    await this.isPropertyRequireAnyZoningChangesNo.check();
    await this.page.waitForTimeout(1000);
    await this.subdivideOrPartialReleasesNo.check();
    await this.page.waitForTimeout(1000);
    await this.removeTwoOrMoreLoadBearingWallsNo.check();
    await this.page.waitForTimeout(1000);
    await this.addingLivableSquareFootageNo.check();
    await this.page.waitForTimeout(1000);
    await this.expandingTheBuildingEnvelopeNo.check();
    await this.page.waitForTimeout(1000);
    await this.anticipatedCompletionSelect.selectOption('Less than 13 Months');

    if (quote.loanProduct === 'New Construction') {
      await this.page.getByLabel('Development strategy').selectOption('rebuild');
      await this.page.getByLabel('Lot status').selectOption('purchasing');
      //await this.page.getByLabel('Anticipated completion').selectOption('Less than 13 Months');
    }
    //wait for all existing network calls to be completed
    //await this.page.waitForLoadState('networkidle', { timeout: 40_000 });
    //await this.page.waitForLoadState('domcontentloaded', { timeout: 40_000 });
    //await this.page.waitForTimeout(20000);
    //await this.page.pause();
    await expect(this.page.locator('#o-form-application-footer--step').getByText('Application', { exact: true })).toBeVisible();
    //await expect(this.page.locator('.loading-spinner')).toBeHidden({ timeout: 60000 });
    await this.nextStepButton.click();
    await expect(this.applicationCompletedLink).toBeVisible();
  }


}