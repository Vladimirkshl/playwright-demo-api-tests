import { ApiResponse } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';

test('Update book via PUT method', async ({ postBook, bookFake, bookFakeToEdit, getBook, bookApiAssertion, putBook, deleteBook }) => {
  const book = await postBook(bookFake);

  let putBookResponse: ApiResponse<IBook>;
  await Report.step('Assert put [Book]', async () => {
    putBookResponse = await putBook(book.body.bookingid, bookFakeToEdit);
    await bookApiAssertion.get(putBookResponse, bookFakeToEdit);
  });

  let getBookResponse: ApiResponse<IBook>;
  await Report.step('Assert [Book] is returned by GET', async () => {
    getBookResponse = await getBook(book.body.bookingid);
    await bookApiAssertion.get(getBookResponse, bookFakeToEdit);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(book.body.bookingid);
  });
});
