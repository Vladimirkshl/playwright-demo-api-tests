import { IBook, IBooking } from '@constants/book';
import { ServicBase } from '@api/book-service/service-base';
import { Report } from '@utils/report';
import { ApiResponse, ResponseMessage, ResponseParsed, StatusCode } from '@constants/api/api';

export class BookApiAssertions extends ServicBase {
  async created(response: ApiResponse<IBooking>, book: IBooking) {
    await Report.subStep('Assert [Created] book response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.OK);

      await this.expectToEqual(response.body.bookingid, book.bookingid);
      await this.expectToEqual(response.body.booking.firstname, book.booking.firstname);
      await this.expectToEqual(response.body.booking.lastname, book.booking.lastname);
      await this.expectToEqual(response.body.booking.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.body.booking.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.body.booking.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.body.booking.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.body.booking.additionalneeds, book.booking.additionalneeds);
    });  
  }

  async get(response: ApiResponse<IBook>, book: IBooking) {
    await Report.subStep('Assert [Get] book response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.OK);

      await this.expectToEqual(response.body.firstname, book.booking.firstname);
      await this.expectToEqual(response.body.lastname, book.booking.lastname);
      await this.expectToEqual(response.body.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.body.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.body.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.body.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.body.additionalneeds, book.booking.additionalneeds);
    });
  }

  async getNotFound(response: ApiResponse<ResponseParsed>) {
    await Report.subStep('Assert GET [Not Found] response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.NOT_FOUND);

      await this.expectToEqual(response.body as string, ResponseMessage.NOT_FOUND);
    });
  }
}
