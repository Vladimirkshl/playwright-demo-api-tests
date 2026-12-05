import { BookApiAssertions } from '@api/book-service/book-api-assertions';
import { test as base } from '@playwright/test';

interface BookApiAssertionFixtures {
  bookApiAssertion: BookApiAssertions;
}

export const test = base.extend<BookApiAssertionFixtures>({
  bookApiAssertion: async ({}, use) => {
    await use(new BookApiAssertions());
  },
});
