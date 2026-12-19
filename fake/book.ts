import { IBooking } from '@constants/book';
import { FakeSimple } from '@fake/fake-simple';
import { Utils } from '@utils/utils';
import { DateFormat } from '@constants/common';
import { Fake } from '@fake/fake';

export const getFakeBook = (): IBooking => {
  return {
    booking: {
      firstname: FakeSimple.firstName(),
      lastname: FakeSimple.lastName(),
      totalprice: Number(FakeSimple.price()),
      depositpaid: FakeSimple.boolean(),
      bookingdates: {
        checkin: Utils.formatDate(FakeSimple.dateInPast(4, 10), DateFormat.yyyy_MM_dd),
        checkout: Utils.formatDate(FakeSimple.dateInPast(3, 5), DateFormat.yyyy_MM_dd),
      },
      ...(FakeSimple.boolean() && {
        additionalneeds: FakeSimple.bookTitle(),
      }),
    },
    bookingid: null,
  };
};

export const getFakeBookNotFound = (book: IBooking): IBooking => {
  book.bookingid = FakeSimple.number(1000, 999999);
  book.failOnStatusCode = false;

  return book;
};

export const getFakeBookInvalid = (book: IBooking): IBooking => {
  if (FakeSimple.boolean()) book.booking.firstname = Fake.simpleInvalid.data(); 
  else delete book.booking.firstname;
  book.failOnStatusCode = false;
  
  return book;
};
