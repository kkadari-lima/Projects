import { test, expect } from './fixtures';
import { LoginPage } from '../pages/LoginPage';
import { StartALoanPage } from '../pages/StartALoanPage';

test('New Loan - STF', async ({ page, quote }) => {
  const loginPage = new LoginPage(page);
  const loanPage = new StartALoanPage(page);

  // Login
  await loginPage.login('Productioncoordinator@opx.com', '*Prueba123');
 
  await loanPage.startNewLoanApplication(quote);
  
})