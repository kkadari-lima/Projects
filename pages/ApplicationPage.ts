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

  async openAndFillInitialApplication() {
    await this.openApplicationButton.click();
    await this.exitStrategySelect.selectOption('Sell');
    await this.propertyTypeWillChangeNo.check();
    await this.isPropertyRequireAnyZoningChangesNo.check();
    await this.subdivideOrPartialReleasesNo.check();
    await this.removeTwoOrMoreLoadBearingWallsNo.check();
    await this.addingLivableSquareFootageNo.check();
    await this.expandingTheBuildingEnvelopeNo.check();
    await this.anticipatedCompletionSelect.selectOption('Less than 13 Months');
    await this.nextStepButton.click();
    await expect(this.applicationCompletedLink).toBeVisible();
  }


}