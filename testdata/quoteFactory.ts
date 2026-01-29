
import { faker } from './fake';
import { createHash } from 'crypto';
import {
  type Quote,
  type loan_product,
  type loan_purpose,
  type property_details,
  type tier,
  type Loan_Type,
  type guaranty,
  type loan_term_bridgeplus,
  type Address,
  type PropertyDetails,
  type Borrower,
  type DealTerms,
  type LoanTerms,
  type ContactCompany,
  type AppraisalPayContact,
  type InsuranceCompany,
  type BaseCustomer,
  type Customer,
  stateLookup,
  Entity,
  company_type
} from './contracts';
import path from 'path';
import Papa from 'papaparse';
import { pseudoGlobalDigits } from '../testdata/utilities';

function addDays(d: Date, days: number) {
  const dt = new Date(d);
  dt.setDate(dt.getDate() + days);
  return dt;
}

function randomFrom<T>(arr: T[]): T {
  const index = faker.number.int({ min: 0, max: arr.length - 1 });
  return arr[index]!;
}

const loanProducts: loan_product[] = ['BridgePlus', 'FixNFlip', 'New Construction'];
const loanPurposes: loan_purpose[] = ['Purchase', 'Refinance'];
const propertyTypes: property_details[] = ['SFR', '2-4 Unit', 'Condo'];
//const borrowerTiers: tier[] = ['1', '2', '3', '4', '5'];
const channels: Loan_Type[] = ['Standard Retail'];
const guaranties: guaranty[] = ['Full Recourse', 'Non-Recourse'];
const loanTermOptions: loan_term_bridgeplus[] = [19]; //loan_term_bridgeplus[] = [13, 19, 24];

let cached: any = undefined

export function readDataFile(filepath: string){
  if (!cached) {
    const fs = require('fs');
    const csvPath = path.resolve(filepath);
    cached = fs.readFileSync(csvPath, 'utf8');
    //cached = JSON.parse(raw) as baseCustomer;
  }
  return cached!;
}

export function getBaseTestData(){
  let testData = readDataFile('./testdata/dynamic_file_parsed-full.csv');
  const parsed = Papa.parse(testData, {
    header: true,
    skipEmptyLines: true
  });

  testData = parsed.data;
  const randomIndex = Math.floor(Math.random() * testData.length);
  return testData[randomIndex];

};

export function addressFactory(overrides: Partial<Address> = {}): Address {
  return {
    firstline: overrides.firstline ?? faker.location.streetAddress(),
    city: overrides.city ?? faker.location.city(),
    state: overrides.state ?? 'CA',
    zipcode: overrides.zipcode ?? faker.location.zipCode('#####').toString().padStart(5, '0'),
  };
}

export function allowedTierRange(product: loan_product): { min: tier; max: tier } {
  if (product === 'New Construction') return { min: 3, max: 5 };
  return { min: 1, max: 5 }; // FixNFlip, BridgePlus
}


/**
 * Creates a coherent Quote with relationships:
 * - FICO between 620 and 800 (typical lending ranges)
 * - liquidity roughly 10–30% of purchase price
 * - afterCompletedValue >= purchase + rehab (with a margin)
 * - appraisalFee in realistic bounds
 * - targetCloseDate ~ 30–60 days ahead
 */
export function quoteFactory(overrides: Partial<Quote> = {}): Quote {
  // Format currency values
  const formatCurrency = (value: number) => `$${value.toLocaleString('en-US')}`;
  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  // Extract numeric values from overrides, handling both old and new structures
  const getPurchasePrice = (): number => {
    if (overrides.dealTerms?.totalPurchasePrice) {
      return parseFloat(overrides.dealTerms.totalPurchasePrice.replace(/[$,]/g, ''));
    }
    return overrides.totalPurchasePrice ?? faker.number.int({ min: 150_000, max: 750_000 });
  };

  const getRehabBudget = (): number => {
    if (overrides.dealTerms?.rehabConBudget) {
      return parseFloat(overrides.dealTerms.rehabConBudget.replace(/[$,]/g, ''));
    }
    return overrides.rehabConBudget ?? faker.number.int({ min: 25_000, max: 250_000 });
  };

  
  const existingDebtAmount = (): number => {
    if (overrides.dealTerms?.existingDebtAmount) {
      return parseFloat(overrides.dealTerms.existingDebtAmount.replace(/[$,]/g, ''));
    }
    return overrides.existingDebtAmount ?? faker.number.int({ min: 2_000, max: 5_000 });
  };
  const baseDebtAmount = existingDebtAmount();
  const basePurchaseNum = getPurchasePrice();
  const baseRehabNum = getRehabBudget();
  const minACV = basePurchaseNum + baseRehabNum;
  const acvBuffer = faker.number.int({ min: 10_000, max: 150_000 });

  const getTargetCloseDate = (): Date => {
    if (overrides.dealTerms?.targetCloseDate) {
      return new Date(overrides.dealTerms.targetCloseDate);
    }
    return overrides.targetCloseDate ?? addDays(new Date(), faker.number.int({ min: 30, max: 60 }));
  };

  const getFicoScore = (): number => {
    if (overrides.borrower?.ficoScore) {
      return typeof overrides.borrower.ficoScore === 'string' 
        ? parseInt(overrides.borrower.ficoScore) 
        : overrides.borrower.ficoScore;
    }
    return overrides.FICOScore ?? faker.number.int({ min: 700, max: 800 });
  };

  const targetCloseDate = getTargetCloseDate();
  const ficoScore = getFicoScore();

  const propertyDetails: PropertyDetails = overrides.propertyDetails ?? {
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: 'CA',
    zipCode : faker.location.zipCode('#####').toString().padStart(5, '0'),
  };


  const entity: Entity = overrides.entity ?? {
    entity: `${faker.company.name()} Ltd`,
    //ein: faker.number.int({ min: 100_000_000, max: 999_999_999 }).toString(),
    ein: pseudoGlobalDigits(9),
    companytype: randomFrom(company_type),
  };
  
  const loanProduct= overrides.loanProduct ?? randomFrom(loanProducts)
  const { min, max } = allowedTierRange(loanProduct);

  const borrower: Borrower = overrides.borrower ?? {
    name: faker.person.fullName(),
    entityName: `${faker.company.name()} Ltd`,
    ficoScore: ficoScore.toString(),
    combinedLiquidity: formatCurrency(Math.round(basePurchaseNum * faker.number.float({ min: 5.0, max: 10.0 }))),
    tier: (overrides.borrowerTier ??
      faker.number.int({ min, max })) as tier
  };

  const customer = (): Customer =>{
    const base: BaseCustomer = getBaseTestData();
    const other: Partial<Customer> = {
      email: faker.internet.email().toLowerCase(),
      phone: faker.string.numeric(10),
      dob: faker.date.birthdate({ min: 18, max: 90, mode: 'age' }).toISOString().split('T')[0] as string,
      state: stateLookup[base.state as keyof typeof stateLookup] as string
    }
    return { ...base, ...other } as Customer;
  };

  const getAfterCompletedVal = (): number => {
    if (overrides.dealTerms?.afterCompletedVal) {
      return parseFloat(overrides.dealTerms.afterCompletedVal.replace(/[$,]/g, ''));
    }
    return overrides.afterCompletedValue ?? (minACV + acvBuffer);
  };

  const dealTerms: DealTerms = overrides.dealTerms ?? {
    targetCloseDate: formatDate(targetCloseDate) as string,
    totalPurchasePrice: formatCurrency(basePurchaseNum),
    lesserOfLotOrPurchase: formatCurrency(basePurchaseNum),
    rehabConBudget: formatCurrency(baseRehabNum),
    existingDebtAmount: formatCurrency(baseDebtAmount),
    afterCompletedVal: formatCurrency(getAfterCompletedVal()),
    noofProperties: 1
  };

  const loanTerms: LoanTerms = overrides.loanTerms ?? {
    channel: randomFrom(channels),
    guaranty: randomFrom(guaranties),
    loanTerm: randomFrom(loanTermOptions).toString(),
    appraisalFee: formatCurrency(faker.number.int({ min: 450, max: 1200 }))
  };

  const contactCompany: ContactCompany = overrides.contactCompany ?? {
    companyName: faker.company.name(),
    companyContactName: faker.person.fullName(),
    companyPhoneNumber: faker.string.numeric(10),
    companyEmail: faker.internet.email(),
  };

  const insuranceCompany: InsuranceCompany = overrides.insuranceCompany ?? {
    companyName: faker.company.name(),
    companyContactName: faker.person.fullName(),
    companyPhoneNumber: faker.string.numeric(10),
    companyEmail: faker.internet.email(),
  };

  const accessContact = overrides.accessContact ?? {
    contactName: faker.person.fullName(),
    contactPhoneNumber: faker.string.numeric(10),
    contactEmail: faker.internet.email(),
  };

  const appraisalPayContact: AppraisalPayContact = overrides.appraisalPayContact ?? {
    contactName: faker.person.fullName(),
    contactPhoneNumber: faker.string.numeric(10),
    contactEmail: faker.internet.email(),
  };

  const q: Quote = {
    quoteName: overrides.quoteName ?? `Quote-${faker.string.alphanumeric(8).toUpperCase()}`,
    loanProduct,
    loanPurpose: overrides.loanPurpose ?? randomFrom(loanPurposes),
    propertyType: overrides.propertyType ?? randomFrom(propertyTypes),
    contactCompany,
    insuranceCompany,
    accessContact,
    appraisalPayContact,
    propertyDetails,
    borrower,
    dealTerms,
    loanTerms,
    customer: typeof customer === "function" ? customer() : customer,
    entity,
  };

  return q;
}

/** Create N quotes (deterministic per worker thanks to seeded faker) */
export function quotesFactory(count: number, overrides: Partial<Quote> = {}): Quote[] {
  return Array.from({ length: count }, () => quoteFactory(overrides));
}

