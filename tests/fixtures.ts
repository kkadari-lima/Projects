
import { test as base, expect } from '@playwright/test';
import { quoteFactory } from '../testdata/quoteFactory';
import type { Quote } from '../testdata/contracts';

type Fixtures = {
  quote: Quote;
};

export const test = base.extend<Fixtures>({
  quote: async ({}, use) => {
    const q = quoteFactory({
      loanProduct: 'New Construction',
      loanPurpose: 'Purchase',
      //borrowerTier: 'A',
    });
    await use(q);
  },
});

export { expect };
