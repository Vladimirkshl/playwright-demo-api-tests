import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook, IBooking } from '@constants/book';
import { ApiFixtures } from './api.fixture';
import { test as base } from '@playwright/test';
import { Fake } from '@fake/fake';
import { Report } from '@utils/report';

interface IBookFixture extends ApiFixtures {
  bookFake: IBooking;

  book: (book: IBooking) => Promise<ApiResponse<IBooking>>;

  getBook: (id: number) => Promise<ApiResponse<IBook>>;

  deleteBook: (id: number) => Promise<ApiResponse<ResponseParsed>>;
}

export const test = base.extend<IBookFixture>({
  bookFake: async ({}, use) => {
    const book = Fake.book();
    Report.attachJson('Book fake', book);
    await use(book);
  },

  book: async ({ bookApi }, use) => {
    await use(async (book: IBooking) => {
      Report.attachJson('Book', book);
      return await bookApi.createBook(book);
    }); 
  },

  getBook: async ({ bookApi }, use) => {
    await use(async (id: number) => {
      return await bookApi.getBook(id);
    });
  },

  deleteBook: async ({ bookApi }, use) => {
    await use(async (id: number) => {
      return await bookApi.deleteBook(id);
    });
  },
});
