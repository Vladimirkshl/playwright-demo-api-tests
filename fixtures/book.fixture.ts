import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook, IBooking } from '@constants/book';
import { ApiFixtures } from '@fixtures/api.fixture';
import { test as base } from '@playwright/test';
import { Fake } from '@fake/fake';
import { Report } from '@utils/report';

interface IBookFixture extends ApiFixtures {
  bookFake: IBooking;
  bookFakeToEdit: IBooking;
  bookFakeNotFound: IBooking;
  bookFakeInvalid: IBooking;

  book: ApiResponse<IBooking>;

  getBook: (id: number, failOnStatusCode?: boolean) => Promise<ApiResponse<IBook>>;

  postBook: (book: IBooking, failOnStatusCode?: boolean) => Promise<ApiResponse<IBooking>>;

  putBook: (id: number, bookToEdit: IBooking) => Promise<ApiResponse<IBook>>;

  patchBook: (id: number, bookToEdit: IBooking) => Promise<ApiResponse<IBook>>;

  deleteBook: (id: number, failOnStatusCode?: boolean) => Promise<ApiResponse<ResponseParsed>>;
}

export const test = base.extend<IBookFixture>({
  bookFake: async ({}, use) => {
    const book = Fake.book();
    Report.attachJson('Fake Book', book);
    await use(book);
  },

  bookFakeToEdit: async ({}, use) => {
    const fakeToEdit = Fake.book();
    Report.attachJson('Fake Book to Edit', fakeToEdit);
    await use(fakeToEdit);
  },

  bookFakeNotFound: async ({ bookFake }, use) => {
    const fakeNotFound = Fake.bookNotFound(bookFake);
    Report.attachJson('Fake Book not found', fakeNotFound);
    await use(fakeNotFound);
  },

  bookFakeInvalid: async ({}, use) => {
    const fakeInvalid = Fake.bookInvalid(Fake.book());
    Report.attachJson('Fake Book not found', fakeInvalid);
    await use(fakeInvalid);
  },

  book: async ({ bookApi, bookFake }, use) => {
    const book = await bookApi.createBook(bookFake);
    Report.attachJson('Book', book);
    await use(book);
  },

  getBook: async ({ bookApi }, use) => {
    await use(async (id: number, failOnStatusCode) => {
      return await bookApi.getBook(id, failOnStatusCode);
    });
  },

  postBook: async ({ bookApi }, use) => {
    await use(async (book: IBooking, failOnStatusCode) => {
      Report.attachJson('Book', book);
      return await bookApi.createBook(book, failOnStatusCode);
    }); 
  },

  putBook: async ({ bookApi }, use) => {
    await use(async (id: number, bookToEdit: IBooking) => {
      Report.attachJson('Book', bookToEdit);
      return await bookApi.putBook(id, bookToEdit);
    }); 
  },

  patchBook: async ({ bookApi }, use) => {
    await use(async (id: number, bookToEdit: IBooking) => {
      Report.attachJson('Book', bookToEdit);
      return await bookApi.patchBook(id, bookToEdit);
    });
  },

  deleteBook: async ({ bookApi }, use) => {
    await use(async (id: number, failOnStatusCode) => {
      return await bookApi.deleteBook(id, failOnStatusCode);
    });
  },
});
