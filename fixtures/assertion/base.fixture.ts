import { mergeTests } from '@playwright/test';
import { test as bookApiAssertionFixture } from '@fixtures/assertion/assertion.fixture';

export const test = mergeTests(bookApiAssertionFixture);
