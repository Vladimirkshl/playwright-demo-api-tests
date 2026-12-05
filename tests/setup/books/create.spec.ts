import { ApiResponse } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';

test('Create book', async ({ book, bookFake, getBook, bookApiAssertion, deleteBook }) => {
  const response = await book(bookFake);

  await Report.step('Assert [Response] book has been created', async () => {
    await bookApiAssertion.created(response, bookFake);
  });

  let bookResponse: ApiResponse<IBook>;
  await Report.step('Assert [Book] is returned by GET', async () => {
    bookResponse = await getBook(response.body.bookingid);
    await bookApiAssertion.get(bookResponse, bookFake);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(response.body.bookingid);
  });
});
