import { test, expect } from './fixtures';
import { LoginPage } from '../pages/LoginPage';
import { StartALoanPage } from '../pages/StartALoanPage';
import { ApplicationPage } from '../pages/ApplicationPage';
import { DocumentUploadPage } from '../pages/DocumentUploadPage';
import { ApplicationAndAuthorisationPage } from '../pages/ApplicationAndAuthorisationPage';
import { CreditPage } from '../pages/CreditPage';
import { ContactsPage } from '../pages/ContactsPage';

test('New Loan - STF', async ({ page, quote }) => {
  const loginPage = new LoginPage(page);
  const loanPage = new StartALoanPage(page);
  const applicationPage = new ApplicationPage(page);
  const documentUploadPage = new DocumentUploadPage(page);
  const applicationAndAuthorisationPage = new ApplicationAndAuthorisationPage(page);
  const contactsPage = new ContactsPage(page);
  const creditPage = new CreditPage(page);

  // Login
  await loginPage.login('Productioncoordinator@opx.com', '*Prueba123');
 
  await loanPage.startNewLoanApplication(quote);
  await applicationPage.openAndFillInitialApplication(quote);
  //documentUploadPage.uploadDocument();
  
})