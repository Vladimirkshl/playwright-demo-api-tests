import { IBook, IBooking } from '@constants/book';
import { ServicBase } from './service-base';
import { Report } from '@utils/report';

export class BookApiAssertions extends ServicBase {
  async created(response: IBooking, book: IBooking) {
    await Report.subStep('Assert [Created] book response', async () => {
      await this.expectToEqual(response.bookingid, book.bookingid);
      await this.expectToEqual(response.booking.firstname, book.booking.firstname);
      await this.expectToEqual(response.booking.lastname, book.booking.lastname);
      await this.expectToEqual(response.booking.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.booking.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.booking.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.booking.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.booking.additionalneeds, book.booking.additionalneeds);
    });  
  }

  async get(response: IBook, book: IBooking) {
    await Report.subStep('Assert [Get] book response', async () => {
      await this.expectToEqual(response.firstname, book.booking.firstname);
      await this.expectToEqual(response.lastname, book.booking.lastname);
      await this.expectToEqual(response.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.additionalneeds, book.booking.additionalneeds);
    });
  }
}
