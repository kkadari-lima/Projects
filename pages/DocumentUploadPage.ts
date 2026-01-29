import { expect, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class DocumentUploadPage {

  constructor(private page: Page) { }

  readonly finalFileUploadButton = this.page.locator('button[name^="m-document-upload-borrower-button"]');
  readonly fileUploadButton = this.page.getByRole('button', { name: 'Drag and Drop your documents' });
  readonly dealContactsHeading = this.page.getByRole('heading', { name: 'Deal contacts' });
  readonly nextStepButton = this.page.getByRole('button', { name: 'Next Step' });

  readonly reviewAndSubmitInProgressLink = this.page.getByRole('link', { name: 'Review & Submit In progress' });
  readonly proceedToReviewAndSubmitButton = this.page.getByRole('button', { name: 'Proceed to Review & Submit' });
  readonly primaryGuarantorTextbox = this.page.getByRole('textbox', { name: 'Primary guarantor' });
  readonly agreeTermsRLOCheckbox = this.page.getByTestId('agreeTermsRLO');
  readonly submitApplicationButton = this.page.getByRole('button', { name: 'Submit application' });
  readonly reviewAndSubmitCompletedLink = this.page.getByRole('link', { name: 'Review & Submit Completed' });
  readonly nextStepAfterSubmitButton = this.page.getByRole('button', { name: 'Next step' });
  readonly appraisalHeading = this.page.getByRole('heading', { name: 'Appraisal', exact: true });

  async clickNextToContactsPage() {
    await expect(this.page.locator('#o-form-application-footer--step').getByText('Application/Documents upload', { exact: true })).toBeVisible();
    await expect(this.nextStepButton).toBeEnabled();
    await this.nextStepButton.click({ trial: true });
    await this.nextStepButton.click();
    await expect(this.dealContactsHeading).toBeVisible();
  }

  async uploadFinalDocument() {

    await this.page.waitForLoadState('domcontentloaded', { timeout: 40_000 });
    await this.finalFileUploadButton.first().isEnabled();
    const uploadButtons = this.finalFileUploadButton;

    const count = await uploadButtons.count();
    for (let i = 0; i < count; i++) {
      const currentButton = uploadButtons.nth(i);

      // Extract the full name to identify the document type dynamically
      const fullName = await currentButton.getAttribute('name');

      // 2. Start waiting for the file chooser before clicking the button
      const fileChooserPromise = this.page.waitForEvent('filechooser');

      // 3. Click the button to trigger the hidden file input
      await currentButton.click();
      try{
        await expect(this.page.locator('#rootPortal').locator('.a-status-tag', { hasText: /^Uploaded$/i  })).not.toBeVisible({ timeout: 3000 });
    
      await this.fileUploadButton.click();

      // 4. Wait for the file chooser to be ready and set the files
      const fileChooser = await fileChooserPromise;
      await fileChooser.setFiles('generic-document.pdf');

      // 4. Verification
      const section = this.page.locator('section.m-upload-document-modal');
      //const statusTag = section.locator('.a-status-tag', { hasText: 'Uploaded' });
      //await expect(statusTag).toBeVisible({timeout: 50_000});
      await this.page.waitForTimeout(10000);
      await expect(this.page.locator('section.m-upload-document-modal').locator('.a-status-tag', { hasText: /^Uploaded$/i  })).toBeVisible({ timeout: 5000 });
      //await this.page.locator('section').filter({ hasText: /^Upload document/ }).getByTestId('closeIcon').click();
      await this.page.locator('section.m-modal.open').getByTestId('closeIcon').first().click({ force: true });

    }catch{ //if already uploaded do not upload again.
    await this.page.locator('section.m-modal.open').getByTestId('closeIcon').first().click({ force: true });
    }

    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }
}

  async uploadDocument() {

    await this.page.waitForLoadState('domcontentloaded', { timeout: 40_000 });
    await this.page.locator('button[name^="m-document-upload-button-"]').first().isEnabled();
    const uploadButtons = this.page.locator('button[name^="m-document-upload-button-"]');
    //const uploadText = this.page.locator('#rootPortal').getByText('Not Uploaded');

    // 2. Count total buttons to avoid index errors
    const count = await uploadButtons.count();

    for (let i = 0; i < count; i++) {
      const currentButton = uploadButtons.nth(i);

      // Extract the full name to identify the document type dynamically
      const fullName = await currentButton.getAttribute('name');

      // 2. Start waiting for the file chooser before clicking the button
      const fileChooserPromise = this.page.waitForEvent('filechooser');

      // 3. Click the button to trigger the hidden file input
      await currentButton.click();
      try{
        const section = this.page.locator('section.m-upload-document-modal');
        await expect(section.locator('.a-status-tag', { hasText: /^Uploaded$/i })).not.toBeVisible({ timeout: 3000 });
        await this.fileUploadButton.click();

        // 4. Wait for the file chooser to be ready and set the files
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles('generic-document.pdf');
  
        // 4. Verification

        const statusTag = section.locator('.a-status-tag', { hasText: /^Uploaded$/i  });
        await expect(statusTag).toBeVisible({timeout: 5_000});
        await this.page.waitForTimeout(10000);
        //await expect(this.page.locator('#rootPortal').locator('.a-status-tag', { hasText: /^Uploaded$/i  })).toBeVisible({ timeout: 5000 });
        //await expect(this.page.locator('section.m-upload-document-modal').locator('.a-status-tag', { hasText: 'Uploaded' })).toBeVisible({ timeout: 50000 });
        //await this.page.locator('section').filter({ hasText: /^Upload document/ }).getByTestId('closeIcon').click();
        await this.page.locator('section.m-modal.open').getByTestId('closeIcon').first().click({ force: true });
  

      }catch{ //if already uploaded do not upload again.
        await this.page.locator('section.m-modal.open').getByTestId('closeIcon').first().click({ force: true });
        }

    }
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    

  }

  async clickNextToSubmit(){
    await expect(this.page.locator('#o-form-application-footer--step').getByText('Borrower application and docs/Documents upload', { exact: true })).toBeVisible();
    await expect(this.proceedToReviewAndSubmitButton).toBeEnabled();
    await this.proceedToReviewAndSubmitButton.click({ force: true });
    //await expect(this.reviewAndSubmitInProgressLink).toBeVisible();
  }

  async reviewAndSubmitApplication() {
    await expect(this.agreeTermsRLOCheckbox).toBeVisible();
    await this.agreeTermsRLOCheckbox.check();
    await expect(this.page.locator('#o-form-application-footer--step').getByText('Application/Review and Submit', { exact: true })).toBeVisible();
    await this.submitApplicationButton.click();
    await expect(this.reviewAndSubmitCompletedLink).toBeVisible();

  }

  async clickNextToLoanOffierReview(){
    await this.nextStepAfterSubmitButton.click();
    //await expect(this.appraisalHeading).toBeVisible();
  }

  async uploadInitialDocuemntsAndGotoContactsStage() {
    await this.uploadDocument();
    await this.clickNextToContactsPage();

  }

  async uploadFinalDocumentsAndSubmitApplication() {
    await this.uploadFinalDocument();
    this.clickNextToSubmit();

  }

  async submitApplication(){
    await this.reviewAndSubmitApplication();
  }


}