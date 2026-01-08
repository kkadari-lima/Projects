import { test, expect } from './fixtures';
import { LoginPage } from '../pages/LoginPage';
import { QuotePage } from '../pages/QuotePage';

test('Quote Builder - STF', async ({ page, quote }) => {
  const loginPage = new LoginPage(page);
  const quotePage = new QuotePage(page);

  // Login
  await loginPage.login('Productioncoordinator@opx.com', '*Prueba123');
  
  // Navigate to home page after login
  const baseUrl = process.env.URL?.split('/auth')[0] || 'https://retail-ui-qa-a5dxb3hjbfcbhke2.z01.azurefd.net';
  await page.goto(baseUrl);
  
  // Start a quote
  await quotePage.quoteButton.click();
  
  // Select LO (using test ID from recorded test - adjust if needed)
  await quotePage.selectLO('Ruben Ribik005Wr000004OkXdIAK');
  
  // Create customer using faker data
  const { faker } = await import('../testdata/fake');
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const email = faker.internet.email({ firstName, lastName });

  await quotePage.createCustomer(firstName, lastName, email);
  
  // Create opportunity
  const oppName = `Opp-${quote.quoteName}`;
  await quotePage.createOpportunity(oppName);
  
  // Wait for the quote form to load
  await expect(quotePage.quoteNameInput).toBeVisible({ timeout: 10000 });
  
  await quotePage.fillQuoteDetails(quote);

  /*
  // Fill in quote details
  await quotePage.fillLoanSummarysection(quote);
  await quotePage.fillBorrowerInfoSection(quote);
  await quotePage.fillDealTermsSection(quote);
  await quotePage.fillloanTermsSection(quote);
  
  // Calculate quote
  await quotePage.calculateButton.click();
  
  // Verify the quote was calculated successfully
  await expect(quotePage.startLoanButton).toBeVisible();
  */

});