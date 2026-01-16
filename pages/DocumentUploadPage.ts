import { expect, Page} from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import type { Quote } from '../testdata/contracts';

dotenv.config({ path: path.resolve(__dirname, '.env') });


export class DocumentUploadPage {
  constructor(private page: Page) {}

    readonly propertyInsuranceUploadButton = this.page.locator('button[name="m-document-upload-button-Property Insurance"]');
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
      await this.nextStepButton.click();
      await expect(this.dealContactsHeading).toBeVisible();
    }

    async uploadDocument() {
      await this.propertyInsuranceUploadButton.click();
      await this.fileUploadButton.setInputFiles('tpo rental one.pdf');
      await expect(this.page.getByRole('img', { name: 'File type matching image' })).toBeVisible();
      await this.page.locator('section').filter({ hasText: 'Upload documentProperty' }).getByTestId('closeIcon').click();

      // Upload Purchase And Sale Agreement document
      await this.page.locator('button[name="m-document-upload-button-Purchase And Sale Agreement"]').click();
      await this.fileUploadButton.setInputFiles('tpo quote eleven.pdf');
      await expect(this.page.getByRole('img', { name: 'File type matching image' })).toBeVisible();
      await this.page.locator('section').filter({ hasText: 'Upload documentPurchase And' }).getByTestId('closeIcon').click();
        await this.page.locator('button[name="m-document-upload-button-SiteX Config - Test"]').click();
        await this.page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
        await expect(this.page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

        await this.page.locator('section').filter({ hasText: 'Upload documentSiteX Config' }).getByTestId('closeIcon').click();
        await expect(this.page.getByRole('link', { name: 'Documents upload Completed' })).toBeVisible();
    }
    
    async reviewAndSubmitApplication() {
        await expect(this.reviewAndSubmitInProgressLink).toBeVisible();
        await this.proceedToReviewAndSubmitButton.click();
        await expect(this.primaryGuarantorTextbox).toBeVisible();
        await this.agreeTermsRLOCheckbox.check();
        await this.submitApplicationButton.click();
        await expect(this.reviewAndSubmitCompletedLink).toBeVisible();

        await this.nextStepAfterSubmitButton.click();
        await expect(this.appraisalHeading).toBeVisible();

    }
}