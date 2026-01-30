import { test, expect } from './fixtures';
import { LoginPage } from '../pages/LoginPage';
import { StartALoanPage } from '../pages/StartALoanPage';
import { ApplicationPage } from '../pages/ApplicationPage';
import { DocumentUploadPage } from '../pages/DocumentUploadPage';
import { ApplicationAndAuthorisationPage } from '../pages/ApplicationAndAuthorisationPage';
import { CreditPage } from '../pages/CreditPage';
import { ContactsPage } from '../pages/ContactsPage';
import { readDataFile } from '../testdata/quoteFactory';
import Papa from 'papaparse';
import path from 'path';
import { DashboardPage } from '../pages/DashboardPage';

let testData: any = () => {
    const fs = require('fs');
    const csvPath = path.resolve('./testdata/testdatafile_regression_qa.csv');
    const parsed = Papa.parse(fs.readFileSync(csvPath, 'utf8'), {
        header: true,
        skipEmptyLines: true
    });
    return parsed.data;
}

const tests = testData();

tests.forEach((row: any) => {

    test('New Loan - STF', async ({ page, quote }) => {
        test.setTimeout(900000); 
        quote = { ...quote, ...row };
        //quote.customer.firstname = 'IRMA';
        //quote.customer.lastname = 'TESTCO';
        const loginPage = new LoginPage(page);
        const loanPage = new StartALoanPage(page);
        const applicationPage = new ApplicationPage(page);
        const documentUploadPage = new DocumentUploadPage(page);
        const applicationAndAuthorisationPage = new ApplicationAndAuthorisationPage(page);
        const contactsPage = new ContactsPage(page);
        const creditPage = new CreditPage(page);
        const dashboardPage = new DashboardPage(page);

        // Login
        if (quote.dologin == 'yes') {
            await loginPage.login(quote.username, quote.password, quote.applicationUrl);
            //await dashboardPage.searchLoan('Quote-F214RTWL');
        }
        if (quote.doloan == 'yes') {
            await loanPage.startNewLoanApplication(quote);
        }
        if (quote.doapplication == 'yes') {
            await applicationPage.openAndFillInitialApplication(quote);
        }
        if (quote.dodocumentUpload == 'yes') {
            await documentUploadPage.uploadInitialDocuemntsAndGotoContactsStage();
        }
        if(quote.doContacts == 'yes'){
            await contactsPage.fillinContactsPageAndGotoApplicationAndAuthorisationPage(quote);
        }
        if(quote.doapplAndAuthorisation == 'yes'){
            await applicationAndAuthorisationPage.fillInAuthorisationPageAndGotoNextPage(quote);
        }
        if(quote.doCredit == 'yes'){
            await creditPage.fillInCreditPageAndGotoDocumentUpload();
        }
        if (quote.dofinaldocumentUpload == 'yes') {
            //await documentUploadPage.searchLoan();
            await documentUploadPage.uploadFinalDocumentsAndSubmitApplication();
        }
        if (quote.doSubmit == 'yes') {
            //await documentUploadPage.searchLoan();
            await documentUploadPage.submitApplication();
        }

    })
});