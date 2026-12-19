import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';

test('Create book', async ({ book, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const bookResponse = await book(bookFake);

  await Report.step('Assert [Response] book has been created', async () => {
    await bookApiAssertion.create(bookResponse, bookFake);
  });

  let response: ApiResponse<IBook>;
  await Report.step('Assert [Book] is returned by GET', async () => {
    response = await getBook(bookResponse.body.bookingid);
    await bookApiAssertion.get(response, bookFake);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(bookResponse.body.bookingid);
  });
});

test('Create book > Validation [500 internal server error]', async ({ book, bookFakeInvalid, bookApiAssertion }) => {
  let response: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Internal Server Error] is returned', async () => {
    response = await book(bookFakeInvalid, bookFakeInvalid.failOnStatusCode);
    await bookApiAssertion.serverError(response);
  });
});

test('Get book > Validation [404 not found]', async ({ getBook, bookApiAssertion, bookFakeNotFound }) => {
  let response: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Not Found] response is returned by GET', async () => {
    response = await getBook(bookFakeNotFound.bookingid, bookFakeNotFound.failOnStatusCode);
    await bookApiAssertion.notFound(response);
  });
});
