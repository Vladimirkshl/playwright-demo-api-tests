import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { test } from '@test';
import { Report } from '@utils/report';

test('Delete book', async ({ postBook, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const book = await postBook(bookFake);

  let deleteBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Delete [Book]', async () => {
    deleteBookResponse = await deleteBook(book.body.bookingid);
    book.body.failOnStatusCode = false;
  });

  await Report.step('Assert [Book] has been deleted', async () => {
    await bookApiAssertion.delete(deleteBookResponse);
  });

  let getBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Book] is not returned by GET', async () => {
    getBookResponse = await getBook(book.body.bookingid, book.body.failOnStatusCode);
    await bookApiAssertion.notFound(getBookResponse);
  });
});

test('Delete book not found > Validation [405 method not allowed] response', async ({ bookFakeNotFound, bookApiAssertion, deleteBook }) => {
  let deleteBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Method Not Allowed] response is returned by DELETE', async () => {
    bookFakeNotFound.failOnStatusCode = false;
    deleteBookResponse = await deleteBook(bookFakeNotFound.bookingid, bookFakeNotFound.failOnStatusCode);
    await bookApiAssertion.methodNotAllowed(deleteBookResponse);
  });
});
