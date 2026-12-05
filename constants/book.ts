export interface IBook {
  firstname: string;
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

export interface IBooking {
  booking: IBook;
  bookingid: number;
}
