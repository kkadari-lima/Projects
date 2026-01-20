
import { faker } from '@faker-js/faker/locale/en_US';

// Make randomness deterministic across runs & parallel workers
const baseSeed = Number(process.env.SEED ?? 12345);
const workerOffset = Number(process.env.TEST_WORKER_INDEX ?? 0);
//faker.seed(baseSeed + workerOffset);

export { faker };
