import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { IBook } from '@constants/book';
import { test } from '@test';
import { Report } from '@utils/report';
import { Utils } from '@utils/utils';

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

test('Update book via PUT method > Validation [500 internal server error]', async ({ postBook, bookFake, getBook, deleteBook, bookFakeInvalid, putBook, bookApiAssertion }) => {
  const book = await postBook(bookFake);

  let putBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Internal Server Error] is returned', async () => {
    putBookResponse = await putBook(book.body.bookingid, bookFakeInvalid);
    await bookApiAssertion.serverError(putBookResponse);
  });

  let getBookResponse: ApiResponse<IBook>;
  await Report.step('Assert [Book] has not been changed', async () => {
    getBookResponse = await getBook(book.body.bookingid);
    await bookApiAssertion.get(getBookResponse, bookFake);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(book.body.bookingid);
  });
});

test('Update book not found via PUT method > Validation [405 method is not allowed]', async ({ bookFakeNotFound, bookFakeToEdit, putBook, bookApiAssertion }) => {
  let putBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Internal Server Error] is returned', async () => {
    bookFakeToEdit.failOnStatusCode = false;
    putBookResponse = await putBook(bookFakeNotFound.bookingid, bookFakeToEdit);
    await bookApiAssertion.methodNotAllowed(putBookResponse);
  });
});

test('Update identical book via PATCH method', async ({ postBook, bookFake, bookFakeToEdit, getBook, bookApiAssertion, patchBook, deleteBook }) => {
  const book = await postBook(bookFake);

  let patchBookResponse: ApiResponse<IBook>;
  await Report.step('Assert patch [Book]', async () => {
    patchBookResponse = await patchBook(book.body.bookingid, bookFakeToEdit);
    await bookApiAssertion.get(patchBookResponse, bookFakeToEdit);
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

test('Update full book via PATCH method', async ({ postBook, bookFake, bookFakeToEdit, getBook, bookApiAssertion, patchBook, deleteBook }) => {
  const book = await postBook(bookFake);
  Object.assign(book.body.booking, Utils.getRandomProperty(bookFakeToEdit.booking));

  let patchBookResponse: ApiResponse<IBook>;
  await Report.step('Assert patch [Book]', async () => {
    patchBookResponse = await patchBook(book.body.bookingid, book.body);
    await bookApiAssertion.get(patchBookResponse, book.body);
  });

  let getBookResponse: ApiResponse<IBook>;
  await Report.step('Assert [Book] is returned by GET', async () => {
    getBookResponse = await getBook(book.body.bookingid);
    await bookApiAssertion.get(getBookResponse, book.body);
  });

  await Report.step('Cleanup [Book]', async () => {
    await deleteBook(book.body.bookingid);
  });
});

test('Update book not found via PATCH method > Validation [405 method is not allowed]', async ({ bookFakeNotFound, bookFakeToEdit, patchBook, bookApiAssertion }) => {
  let patchBookResponse: ApiResponse<ResponseParsed>;
  await Report.step('Assert [Internal Server Error] is returned', async () => {
    bookFakeToEdit.failOnStatusCode = false;
    patchBookResponse = await patchBook(bookFakeNotFound.bookingid, bookFakeToEdit);
    await bookApiAssertion.methodNotAllowed(patchBookResponse);
  });
});
