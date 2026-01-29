import { expect, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class CreditPage {
  constructor(private page: Page) { }

  readonly uploadTemplateButton = this.page.getByRole('radio', { name: 'Upload your own template' });
  readonly buttonIcon = this.page.getByTestId('button-icon');
  readonly dragAndDropButton = this.page.getByRole('button', { name: 'Drag and Drop your documents' });
  readonly fileTypeMatchingImage = this.page.getByRole('img', { name: 'File type matching image' });
  readonly uploadDocumentCreditSection = this.page.locator('section').filter({ hasText: 'Upload documentCredit' });
  readonly authorizationDocumentLink = this.page.getByRole('link', { name: 'Authorization document.pdf' });
  readonly orderNewCreditButton = this.page.getByRole('button', { name: 'Order new credit' });
  readonly orderNewCreditHeading = this.page.getByRole('heading', { name: 'Order new credit' });
  readonly hardPullRadio = this.page.getByRole('radio', { name: 'Hard pull' });
  readonly orderCreditButton = this.page.getByRole('button', { name: 'Order credit' });
  readonly creditUpdatedForm = this.page.locator('form');
  readonly confirmForReviewButton = this.page.getByRole('button', { name: 'Confirm for review' });
  readonly approveForUnderwritingHeading = this.page.getByRole('heading', { name: 'Approve for Underwriting' });
  readonly yesProceedButton = this.page.getByRole('button', { name: 'Yes, proceed' });
  readonly orderNewCreditAgainButton = this.page.getByRole('button', { name: 'Order new credit' });
  readonly orderNewCreditDenyForText = this.page.getByText('Order new creditDeny for');
  readonly lolaSasLink = this.page.getByRole('link', { name: 'LOLA S.A.S' });
  readonly nextStepButton = this.page.getByRole('button', { name: 'Next Step' });
  readonly creditCompletedLink = this.page.getByRole('link', { name: 'Credit Completed' });

  async uploadCreditAuthorisation() {
    await this.page.waitForTimeout(10000);
    if (!(await this.uploadTemplateButton.isChecked())) {
      const fileChooserPromise = this.page.waitForEvent('filechooser');
      await this.page.waitForLoadState('domcontentloaded', { timeout: 30_000 });
      //await expect(this.uploadTemplateButton).not.toBeChecked({ timeout: 20000 });
      await this.uploadTemplateButton.check();
      await this.buttonIcon.click();
      await this.dragAndDropButton.click();
      const fileChooser = await fileChooserPromise;
      await fileChooser.setFiles('generic-document.pdf');
      //await this.dragAndDropButton.setInputFiles('generic-document.pdf');
      await expect(this.fileTypeMatchingImage.first()).toBeVisible();
      //await expect(this.authorizationDocumentLink).toBeVisible();
      await this.page.waitForTimeout(10000);
      await expect(this.page.locator('section.m-modal.open').getByText('Uploaded', { exact: true })).toBeVisible();
      //await expect(this.page.locator('#rootPortal').getByText('Uploaded', { exact: true })).toBeVisible();
      await this.uploadDocumentCreditSection.getByTestId('closeIcon').click();
    }
  }

  async orderCreditWithHardPull() {
    await this.page.waitForTimeout(5000);
    if (await this.orderNewCreditButton.isVisible()) {
      await this.orderNewCreditButton.click();
      // await expect(this.page.getByRole('heading', { name: 'Order new credit' })).toBeVisible();
      await this.hardPullRadio.check();
      await this.orderCreditButton.click();
      await this.page.waitForTimeout(30000);
      await expect(this.page.locator('form').filter({ hasText: 'Select the option of how you' })).not.toBeVisible();
      //await expect(this.page.locator('form').filter({ hasText: /^Primary Sponsor \(/i })).toContainText('Credit report updated');
      //await expect(this.approveForUnderwritingHeading).toBeVisible();
    }
    try {
      await expect(this.confirmForReviewButton).toBeVisible({ timeout: 30000 })
      await this.confirmForReviewButton.click();
      await this.yesProceedButton.click();
      await this.page.waitForTimeout(10000);
      // await expect(this.orderNewCreditAgainButton).toBeVisible();
    } catch {// Do not do Confirm for review if already done - it only appears once
      await this.page.waitForTimeout(10000);
    }

  }

  async proceedToNextStep() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await expect(this.page.locator('#o-form-application-footer--step').getByText('Borrower application and docs/Credit', { exact: true })).toBeVisible();
    await expect(this.nextStepButton).toBeEnabled({ timeout: 30000 })
    await this.nextStepButton.click();
    await expect(this.creditCompletedLink).toBeVisible();
  }

  async fillInCreditPageAndGotoDocumentUpload() {
    await this.uploadCreditAuthorisation();
    await this.orderCreditWithHardPull();
    await this.proceedToNextStep();

  }
}