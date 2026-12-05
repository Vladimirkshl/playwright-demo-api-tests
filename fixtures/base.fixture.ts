import { mergeTests } from '@playwright/test';
import { test as apiFixture } from '@fixtures/api.fixture';
import { test as bookFixture } from '@fixtures/book.fixture';
import { test as assertionsFixture } from '@fixtures/assertion/base.fixture';

export const test = mergeTests(apiFixture, bookFixture, assertionsFixture);
