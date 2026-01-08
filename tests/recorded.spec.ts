import { chromium } from '@playwright/test';


(async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/auth?callbackUrl=https%3A%2F%2Fretail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net');
  // await expect(page.getByRole('img', { name: 'Lima One Capital background' })).toBeVisible();

  await page.locator('section').nth(2).click();
  await page.getByRole('textbox', { name: 'Enter email address' }).click();
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('Productioncoordinator@opx.com');
  await page.getByRole('textbox', { name: 'Enter password' }).click();
  await page.getByRole('textbox', { name: 'Enter password' }).click();
  await page.getByRole('textbox', { name: 'Enter password' }).click();
  await page.getByRole('textbox', { name: 'Enter password' }).fill('*Prueba123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/');
  // await expect(page.locator('#basic-info--user-role')).toContainText('Production Coordinator');
  await page.getByRole('button', { name: 'Start a quote' }).click();
  // await expect(page.getByRole('button', { name: 'Quote details' })).toBeVisible();

  await page.getByRole('button', { name: 'Select' }).first().click();
  // await expect(page.getByRole('row', { name: 'LO name Email' })).toBeVisible();

  await page.getByTestId('Ruben Ribik005Wr000004OkXdIAK').check();
  await page.locator('#rootPortal').getByRole('button', { name: 'Select', exact: true }).click();
  // await expect(page.getByRole('button', { name: 'Ruben Ribik' })).toBeVisible();

  await page.getByRole('button', { name: 'Select' }).first().click();
  // await expect(page.getByRole('heading', { name: 'Customers', exact: true })).toBeVisible();

  await page.getByRole('radio', { name: 'Create new' }).check();
  // await expect(page.getByRole('heading', { name: 'New customer' })).toBeVisible();

  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('kamone');
  await page.getByRole('textbox', { name: 'First name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name' }).fill('kamtwo');
  await page.getByRole('textbox', { name: 'Last name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email' }).fill('kamone@two.com');
  await page.getByRole('button', { name: 'Create' }).click();
  // await expect(page.getByRole('button', { name: 'kamone kamtwo' })).toBeVisible();

  await page.getByRole('button', { name: 'Select', exact: true }).click();
  // await expect(page.getByRole('heading', { name: 'Deal', exact: true })).toBeVisible();

  await page.getByRole('radio', { name: 'Create new' }).check();
  // await expect(page.getByRole('heading', { name: 'Opportunity details' })).toBeVisible();

  await page.locator('input[name="opportunity-name"]').click();
  await page.locator('input[name="opportunity-name"]').fill('test opp one');
  await page.getByRole('button', { name: 'Create' }).click();
  // await expect(page.getByRole('button', { name: 'test opp one' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Quote name' }).click();
  await page.getByRole('textbox', { name: 'Quote name' }).fill('recorded quote one');
  await page.locator('select[name="loanProduct"]').selectOption('FixNFlip');
  await page.locator('select[name="loanPurpose"]').selectOption('Purchase');
  await page.locator('select[name="propertyType"]').selectOption('SFR');
  await page.locator('input[name="propertyAddress"]').click();
  await page.locator('input[name="propertyAddress"]').fill('street one');
  await page.locator('input[name="propertyAddress"]').press('Tab');
  await page.getByRole('textbox', { name: 'City' }).fill('cityo ');
  await page.getByLabel('State', { exact: true }).selectOption('CA');
  await page.getByRole('spinbutton', { name: 'Zip code' }).click();
  await page.getByRole('spinbutton', { name: 'Zip code' }).fill('11211');
  await page.locator('input[name="primaryGuarantor"]').click();
  await page.locator('input[name="primaryGuarantor"]').fill('guaran one');
  await page.locator('input[name="borrowingEntity"]').click();
  await page.locator('input[name="borrowingEntity"]').fill('test entity');
  await page.getByPlaceholder('Enter number').click();
  await page.getByPlaceholder('Enter number').fill('700');
  await page.locator('input[name="combinedLiquidity"]').click();
  await page.locator('input[name="combinedLiquidity"]').fill('$100,0000');
  await page.getByText('Primary guarantorSecondary').click();
  await page.locator('select[name="borrowerTier"]').selectOption('3');
  await page.locator('select[name="channel"]').selectOption('Standard Retail');
  await page.locator('select[name="guaranty"]').selectOption('Full Recourse');
  await page.locator('select[name="loanTerm"]').selectOption('19');
  await page.locator('input[name="appraisalFee"]').click();
  await page.locator('input[name="appraisalFee"]').fill('$1200');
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
  await page.getByPlaceholder('Enter value', { exact: true }).click();
  await page.getByPlaceholder('Enter value', { exact: true }).fill('1');
  await page.getByText('Scenario builder> New quoteNew quoteStepQuote detailsQuote termsQuote ownerLoan').click();
  await page.getByRole('button', { name: 'Calculate' }).click();
  await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/scenario-builder/STF-9321');
  // await expect(page.getByRole('heading', { name: 'recorded quote one #' })).toBeVisible();

  await page.getByRole('button', { name: 'Generate PDF' }).click();
  // await expect(page.getByRole('menuitem', { name: 'Customer PDF' })).toBeVisible();

  await page.getByRole('menuitem', { name: 'Internal PDF' }).click();
  await page.getByRole('button', { name: 'Start a loan' }).click();
  // await expect(page.getByRole('heading', { name: 'Start a loan' })).toBeVisible();

  await page.locator('#rootPortal').getByRole('button', { name: 'Start a loan' }).click();
  await page.getByRole('checkbox', { name: 'Send quote calculation to' }).uncheck();
  await page.locator('#rootPortal').getByRole('button', { name: 'Start a loan' }).click();
  // await expect(page.getByRole('button', { name: 'Step 1: Broker assignment' })).toBeVisible();

  await page.getByRole('radio', { name: 'Retail' }).check();
  await page.getByRole('radio', { name: 'No', exact: true }).check();
  // await expect(page.getByRole('heading', { name: 'Customer details' })).toBeVisible();

  await page.locator('#no-broker').check();
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First name' }).fill('SYLVIA');
  await page.getByRole('textbox', { name: 'First name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name' }).fill('TESTCO');
  await page.getByRole('textbox', { name: 'Date of birth' }).fill('2007-12-06');
  await page.getByRole('textbox', { name: 'Social security number' }).click();
  await page.getByRole('textbox', { name: 'Social security number' }).press('ControlOrMeta+V');
  await page.getByRole('textbox', { name: 'Social security number' }).fill('000-86-0638');
  await page.getByRole('textbox', { name: 'Phone number' }).click();
  await page.getByRole('textbox', { name: 'Phone number' }).fill('736-463-6534');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('SYLVIA');
  await page.getByRole('textbox', { name: 'Email' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Email' }).fill('SYLVIA.testco@mail.com');
  await page.getByRole('textbox', { name: 'Street address' }).click();
  await page.getByRole('textbox', { name: 'Street address' }).fill('3612 alimnoy pl # c');
  await page.getByRole('textbox', { name: 'Street address' }).press('Tab');
  await page.locator('#o-new-loan-customer-details__form__city').fill('La Crescenta');
  await page.locator('#o-new-loan-customer-details__form__state').selectOption('CA');
  await page.getByRole('spinbutton', { name: 'Zipcode' }).click();
  await page.getByRole('spinbutton', { name: 'Zipcode' }).fill('91214');
  await page.getByText('First nameLast nameDate of').click();
  await page.getByRole('textbox', { name: 'Street address' }).click();
  await page.getByRole('textbox', { name: 'Street address' }).click();
  await page.getByRole('textbox', { name: 'Street address' }).fill('3612 alimnoy pl');
  await page.getByRole('button', { name: 'Create new customer' }).click();
  // await expect(page.getByRole('heading', { name: 'Are you sure?' })).toBeVisible();

  await page.getByTestId('pin-icon').click();
  // await expect(page.getByRole('main')).toContainText('Customer succesfully created');
  await page.getByRole('radio', { name: 'I know which entity I want to' }).check();
  // await expect(page.getByRole('heading', { name: 'Entity details' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Borrowing entity name' }).click();
  await page.getByRole('textbox', { name: 'Borrowing entity name' }).fill('testentity');
  await page.getByRole('textbox', { name: 'Borrowing entity name' }).press('Tab');
  await page.getByLabel('Company type').selectOption('General Partnership');
  await page.getByRole('textbox', { name: 'Business EIN' }).click();
  await page.getByRole('textbox', { name: 'Business EIN' }).fill('34-75636363');
  await page.getByRole('textbox', { name: 'Registered to do business in' }).click();
  // await expect(page.getByRole('checkbox', { name: 'Alabama' })).toBeVisible();

  await page.getByRole('checkbox', { name: 'California' }).check();
  await page.getByRole('checkbox', { name: 'Florida' }).check();
  await page.getByTestId('createNewEntity-button').click();
  // await expect(page.getByRole('main')).toContainText('Successfully created entity');
  await page.getByRole('button', { name: 'Select LO' }).click();
  // await expect(page.getByRole('row', { name: 'Name Email' })).toBeVisible();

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

  await page.getByRole('button', { name: 'Open Application' }).click();
  await page.getByLabel('Exit strategy').selectOption('Sell');
  await page.locator('#propertyTypeWillChangeNo').check();
  await page.locator('#isPropertyRequireAnyZoningChangesNo').check();
  await page.locator('#subdivideOrPartialReleasesNo').check();
  await page.locator('#removeTwoOrMoreLoadBearingWallsNo').check();
  await page.locator('#addingLivableSquareFootageNo').check();
  await page.locator('#expandingTheBuildingEnvelopeNo').check();
  await page.getByLabel('Anticipated completion').selectOption('Less than 13 Months');
  await page.getByRole('button', { name: 'Next Step' }).click();
  // await expect(page.getByRole('link', { name: 'Application Completed' })).toBeVisible();

  await page.locator('button[name="m-document-upload-button-Property Insurance"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('tpo rental one.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentProperty' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-button-Purchase And Sale Agreement"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('tpo quote eleven.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentPurchase And' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-button-SiteX Config - Test"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentSiteX Config' }).getByTestId('closeIcon').click();
  // await expect(page.getByRole('link', { name: 'Documents upload Completed' })).toBeVisible();

  await page.getByRole('button', { name: 'Next Step' }).click();
  // await expect(page.getByRole('heading', { name: 'Deal contacts' })).toBeVisible();

  await page.locator('input[name="companyCompanyName"]').click();
  await page.locator('input[name="companyCompanyName"]').fill('comp name');
  await page.locator('input[name="companyCompanyName"]').press('Tab');
  await page.locator('input[name="companyContactName"]').fill('comp cont');
  await page.locator('input[name="companyPhoneNumber"]').click();
  await page.locator('input[name="companyPhoneNumber"]').fill('343-244-55444');
  await page.locator('input[name="companyEmail"]').click();
  await page.locator('input[name="companyEmail"]').fill('test@testone.com');
  await page.locator('input[name="insuranceCompanyName"]').click();
  await page.locator('input[name="insuranceCompanyName"]').fill('comp two');
  await page.locator('input[name="insuranceCompanyName"]').press('Tab');
  await page.locator('input[name="insuranceContactName"]').fill('comp con one');
  await page.locator('input[name="insuranceContactName"]').press('Tab');
  await page.locator('input[name="insurancePhoneNumber"]').fill('244-444-45554');
  await page.locator('input[name="insurancePhoneNumber"]').press('Tab');
  await page.locator('input[name="insuranceEmail"]').fill('one@two.com');
  await page.getByRole('textbox', { name: 'Contact name' }).click();
  await page.getByRole('textbox', { name: 'Contact name' }).fill('access con');
  await page.getByRole('textbox', { name: 'Contact name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Phone number' }).fill('458-494-94954');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('three@two.com');
  await page.getByRole('button', { name: 'Next Step' }).click();
  await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/loans/ZibPs9Sh9Xw2lhJpf3tq/loan-application/borrower-application');
  // await expect(page.getByRole('button', { name: 'Primary Sponsor' })).toBeVisible();

  await page.getByRole('spinbutton', { name: 'Estimated credit score' }).click();
  await page.getByRole('spinbutton', { name: 'Estimated credit score' }).fill('700');
  // await expect(page.getByRole('link', { name: 'Quote Completed' })).toBeVisible();

  await page.getByTestId('convictionIndicatorNo').check();
  await page.getByTestId('outstandingLawsuitsIndicatorNo').check();
  await page.getByTestId('outstandingJudgmentsIndicatorNo').check();
  await page.getByTestId('bankruptcyIndicatorNo').check();
  await page.getByTestId('foreclosureIndicatorNo').check();
  await page.getByTestId('input-percentage-nNJlTNUJHSiEPljK2130').click();
  await page.getByTestId('input-percentage-nNJlTNUJHSiEPljK2130').click();
  await page.getByTestId('input-percentage-nNJlTNUJHSiEPljK2130').fill('5%1');
  // await expect(page.getByRole('row', { name: '*cash, stocks, bonds, 401k,' })).toBeVisible();

  await page.getByRole('button', { name: 'Next Step' }).click();
  await page.getByRole('button', { name: 'Next Step' }).click();
  await page.getByTestId('mortgageDelinquentIndicatorNo').check();
  await page.getByRole('button', { name: 'Next Step' }).click();
  // await expect(page.getByRole('link', { name: 'Application & Authorization' })).toBeVisible();

  await page.getByRole('radio', { name: 'Upload your own template' }).check();
  await page.getByTestId('button-icon').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('test (4).pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentCredit' }).getByTestId('closeIcon').click();
  // await expect(page.getByRole('link', { name: 'Authorization document.pdf' })).toBeVisible();

  await page.getByRole('button', { name: 'Order new credit' }).click();
  // await expect(page.getByRole('heading', { name: 'Order new credit' })).toBeVisible();

  await page.getByRole('radio', { name: 'Hard pull' }).check();
  await page.getByRole('button', { name: 'Order credit' }).click();
  // await expect(page.locator('form')).toContainText('Credit report updated');
  await page.getByRole('button', { name: 'Confirm for review' }).click();
  // await expect(page.getByRole('heading', { name: 'Approve for Underwriting' })).toBeVisible();

  await page.getByRole('button', { name: 'Yes, proceed' }).click();
  // await expect(page.getByRole('button', { name: 'Order new credit' })).toBeVisible();

  await page.getByText('Order new creditDeny for').click();
  await page.goto('https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net/loans/ZibPs9Sh9Xw2lhJpf3tq/loan-application/borrower-credit');
  // await expect(page.getByRole('link', { name: 'LOLA S.A.S' })).toBeVisible();

  await page.getByRole('button', { name: 'Next Step' }).click();
  // await expect(page.getByRole('link', { name: 'Credit Completed' })).toBeVisible();

  await page.locator('button[name="m-document-upload-borrower-button-Entity EIN"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('sample_4MiB-4.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentEntity' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-Entity Governing Documents"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('sample_4MiB-4 - Copy.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentEntity' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-Entity Organizational Documents"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('top fixnflip two.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentEntity' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-Evidence of Good Standing"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('tpo rental one.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentEvidence of' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-SREO"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('test (1).pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentSREOSupported' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-SREO"]').click();
  // await expect(page.getByRole('button', { name: 'Drag and Drop your documents' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentSREOSupported' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-Sponsor Application"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('Valid.pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentSponsor' }).getByTestId('closeIcon').click();
  await page.locator('button[name="m-document-upload-borrower-button-Sponsor Government Issued Photo ID"]').click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).click();
  await page.getByRole('button', { name: 'Drag and Drop your documents' }).setInputFiles('test (1).pdf');
  // await expect(page.getByRole('img', { name: 'File type matching image' })).toBeVisible();

  await page.locator('section').filter({ hasText: 'Upload documentSponsor' }).getByTestId('closeIcon').click();
  // await expect(page.getByRole('link', { name: 'Review & Submit In progress' })).toBeVisible();

  await page.getByRole('button', { name: 'Proceed to Review & Submit' }).click();
  // await expect(page.getByRole('textbox', { name: 'Primary guarantor' })).toBeVisible();

  await page.getByTestId('agreeTermsRLO').check();
  await page.getByRole('button', { name: 'Submit application' }).click();
  // await expect(page.getByRole('link', { name: 'Review & Submit Completed' })).toBeVisible();

  await page.getByRole('button', { name: 'Next step' }).click();
  // await expect(page.getByRole('heading', { name: 'Appraisal', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Add appraisal fee to payment' }).click();
  // await expect(page.getByRole('row', { name: 'Purpose of payment Payment' })).toBeVisible();

  await page.getByRole('radio', { name: 'Someone else' }).check();
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('kam');
  await page.getByRole('textbox', { name: 'First name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name' }).fill('test');
  await page.getByRole('textbox', { name: 'Last name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email address' }).fill('kam@test.com');
  await page.getByRole('button', { name: 'Send payment link' }).click();

  // ---------------------
  await context.close();
  await browser.close();
})();