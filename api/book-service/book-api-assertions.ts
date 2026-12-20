import { IBook, IBooking } from '@constants/book';
import { ServicBase } from '@api/service-base';
import { Report } from '@utils/report';
import { ApiResponse, ResponseMessage, ResponseParsed, StatusCode } from '@constants/api/api';
import { SchemaValidator } from '@utils/schema-validator';
import { createBookingResponseSchema, getBookResponseSchema } from '@schemas/book-service/book.schema';

export class BookApiAssertions extends ServicBase {
  async create(response: ApiResponse<IBooking>, book: IBooking) {
    await Report.subStep('Assert [Created] book response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.OK);

      await this.expectToEqual(response.body.bookingid, book.bookingid);
      await this.expectToEqual(response.body.booking.firstname as string, book.booking.firstname as string);
      await this.expectToEqual(response.body.booking.lastname, book.booking.lastname);
      await this.expectToEqual(response.body.booking.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.body.booking.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.body.booking.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.body.booking.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.body.booking.additionalneeds, book.booking.additionalneeds);

      await this.assertIsSchemaMatched(SchemaValidator.validate(response.body, createBookingResponseSchema));
    });
  }

  async delete(response: ApiResponse<ResponseParsed>) {
    await Report.subStep('Assert [Delete] book response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.CREATED);
      
      await this.expectToEqual(response.body as string, ResponseMessage.CREATED);
    });
  }

  async get(response: ApiResponse<IBook>, book: IBooking) {
    await Report.subStep('Assert [Get] book response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.OK);

      await this.expectToEqual(response.body.firstname as string, book.booking.firstname as string);
      await this.expectToEqual(response.body.lastname, book.booking.lastname);
      await this.expectToEqual(response.body.totalprice, book.booking.totalprice);
      await this.expectToEqual(response.body.depositpaid, book.booking.depositpaid);
      await this.expectToEqual(response.body.bookingdates.checkin, book.booking.bookingdates.checkin);
      await this.expectToEqual(response.body.bookingdates.checkout, book.booking.bookingdates.checkout);
      if (book.booking.additionalneeds) await this.expectToEqual(response.body.additionalneeds, book.booking.additionalneeds);
      
      await this.assertIsSchemaMatched(SchemaValidator.validate(response.body, getBookResponseSchema));
    });
  }

  async methodNotAllowed(response: ApiResponse<ResponseParsed>) {
    await Report.subStep('Assert DELETE [Method Not Allowed] response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.METHOD_NOT_ALLOWED);

      await this.expectToEqual(response.body as string, ResponseMessage.METHOD_NOT_ALLOWED);
    });
  }

  async notFound(response: ApiResponse<ResponseParsed>) {
    await Report.subStep('Assert GET [Not Found] response', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.NOT_FOUND);

      await this.expectToEqual(response.body as string, ResponseMessage.NOT_FOUND);
    });
  }

  async serverError(response: ApiResponse<ResponseParsed>) {
    await Report.subStep('Assert POST [Internal Server Error]', async () => {
      await this.expectToEqual(response.statusCode, StatusCode.INTERNAL_SERVER_ERROR);
      
      await this.expectToEqual(response.body as string, ResponseMessage.INTERNAL_SERVER_ERROR);
    });
  }
}
