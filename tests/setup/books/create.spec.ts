import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';

test('Create book', async ({ postBook, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const book = await postBook(bookFake);

  await Report.step('Assert [Response] book has been created', async () => {
    await bookApiAssertion.create(book, bookFake);
  });

  let getBookResponse: ApiResponse<IBook>;
  await Report.step('Assert [Book] is returned by GET', async () => {
    getBookResponse = await getBook(book.body.bookingid);
    await bookApiAssertion.get(getBookResponse, bookFake);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(book.body.bookingid);
  });
});

test('Create book > Validation [500 internal server error]', async ({ postBook, bookFakeInvalid, bookApiAssertion }) => {
  let postBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Internal Server Error] is returned', async () => {
    postBookResponse = await postBook(bookFakeInvalid, bookFakeInvalid.failOnStatusCode);
    await bookApiAssertion.serverError(postBookResponse);
  });
});

test('Get book > Validation [404 not found]', async ({ getBook, bookApiAssertion, bookFakeNotFound }) => {
  let getBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Not Found] response is returned by GET', async () => {
    getBookResponse = await getBook(bookFakeNotFound.bookingid, bookFakeNotFound.failOnStatusCode);
    await bookApiAssertion.notFound(getBookResponse);
  });
});
