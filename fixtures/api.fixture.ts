import { BookApi } from '@api/book-service/book-api';
import { ApiUtils } from '@utils/api-utils';
import { test as base } from '@playwright/test';

export interface ApiFixtures {
  bookApi: BookApi;
}

const apis = ApiUtils.apis();

export const test = base.extend<ApiFixtures>({
  bookApi: async ({}, use) => await use(apis.bookApi()),
});
