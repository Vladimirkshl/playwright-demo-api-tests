import { IFailOnStatusCode } from '@constants/common';

export interface IBook {
  firstname?: string | unknown;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: IBookingDates;
  additionalneeds?: string;
}

interface IBookingDates {
  checkin: string,
  checkout: string,
}

export interface IBooking extends IFailOnStatusCode {
  booking: IBook;
  bookingid: number;
}
