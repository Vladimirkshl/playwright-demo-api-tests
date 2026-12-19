import { IBooking } from '@constants/book';
import { getFakeBook, getFakeBookInvalid, getFakeBookNotFound } from '@fake/book';
import { FakeSimpleInvalid } from '@fake/fake-simple-invalid';

export class Fake {
  static simpleInvalid = FakeSimpleInvalid;

  static book = () => getFakeBook();
  static bookNotFound = (book: IBooking) => getFakeBookNotFound(book);

  static bookInvalid = (book: IBooking) => getFakeBookInvalid(book);
}
