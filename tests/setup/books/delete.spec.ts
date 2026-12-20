import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { test } from '@test';
import { Report } from '@utils/report';

test('Delete book', async ({ postBook, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const book = await postBook(bookFake);

  let response: ApiResponse<ResponseParsed>;
  await Report.step('Delete [Book]', async () => {
    response = await deleteBook(book.body.bookingid);
    book.body.failOnStatusCode = false;
  });

  await Report.step('Assert [Book] has been deleted', async () => {
    await bookApiAssertion.delete(response);
  });

  await Report.step('Assert [Book] is not returned by GET', async () => {
    response = await getBook(book.body.bookingid, book.body.failOnStatusCode);
    await bookApiAssertion.notFound(response);
  });
});

test('Delete book > Validation [405 method not allowed] response', async ({ bookFakeNotFound, bookApiAssertion, deleteBook }) => {
  let response: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Mrthod Not Allowed] response is returned by DELETE', async () => {
    bookFakeNotFound.failOnStatusCode = false;
    response = await deleteBook(bookFakeNotFound.bookingid, bookFakeNotFound.failOnStatusCode);
    await bookApiAssertion.methodNotAllowed(response);
  });
});
