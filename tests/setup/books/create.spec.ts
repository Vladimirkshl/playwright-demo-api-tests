import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';

test('Create book', async ({ book, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const bookResponse = await book(bookFake);

  await Report.step('Assert [Response] book has been created', async () => {
    await bookApiAssertion.created(bookResponse, bookFake);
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

test('Get book which doesn\'t exist', async ({ getBook, bookApiAssertion, bookFakeNotFound }) => {
  let response: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Not Found] response is returned by GET', async () => {
    response = await getBook(bookFakeNotFound.bookingid, bookFakeNotFound.failOnStatusCode);
    await bookApiAssertion.getNotFound(response);
  });
});
