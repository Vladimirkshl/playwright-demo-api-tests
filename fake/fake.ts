import { IBooking } from '@constants/book';
import { getFakeBook, getFakeBookNotFound } from '@fake/book';

export class Fake {
  static book = () => getFakeBook();
  static bookNotFound = (book: IBooking) => getFakeBookNotFound(book);
}
