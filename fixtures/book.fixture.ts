import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook, IBooking } from '@constants/book';
import { ApiFixtures } from '@fixtures/api.fixture';
import { test as base } from '@playwright/test';
import { Fake } from '@fake/fake';
import { Report } from '@utils/report';

interface IBookFixture extends ApiFixtures {
  bookFake: IBooking;
  bookFakeNotFound: IBooking;
  bookFakeInvalid: IBooking;

  postBook: (book: IBooking, failOnStatusCode?: boolean) => Promise<ApiResponse<IBooking>>;

  getBook: (id: number, failOnStatusCode?: boolean) => Promise<ApiResponse<IBook>>;

  deleteBook: (id: number, failOnStatusCode?: boolean) => Promise<ApiResponse<ResponseParsed>>;
}

export const test = base.extend<IBookFixture>({
  bookFake: async ({}, use) => {
    const book = Fake.book();
    Report.attachJson('Fake Book', book);
    await use(book);
  },

  bookFakeNotFound: async ({ bookFake }, use) => {
    const fakeNotFound = Fake.bookNotFound(bookFake);
    Report.attachJson('Fake Book not found', fakeNotFound);
    await use(fakeNotFound);
  },

  bookFakeInvalid: async ({ bookFake }, use) => {
    const fakeInvalid = Fake.bookInvalid(bookFake);
    Report.attachJson('Fake Book not found', fakeInvalid);
    await use(fakeInvalid);
  },

  postBook: async ({ bookApi }, use) => {
    await use(async (book: IBooking, failOnStatusCode) => {
      Report.attachJson('Book', book);
      return await bookApi.createBook(book, failOnStatusCode);
    }); 
  },

  getBook: async ({ bookApi }, use) => {
    await use(async (id: number, failOnStatusCode) => {
      return await bookApi.getBook(id, failOnStatusCode);
    });
  },

  deleteBook: async ({ bookApi }, use) => {
    await use(async (id: number, failOnStatusCode) => {
      return await bookApi.deleteBook(id, failOnStatusCode);
    });
  },
});
