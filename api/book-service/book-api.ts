import { ApiBase } from '@api/base';
import { ApiResponse, ResponseParsed } from '@constants/api/api';
import { BOOKING_SERVICE_API, BOOKING_SERVICE_ENDPOINT } from '@constants/api/book-service';
import { IBook, IBooking } from '@constants/book';
import { Report } from '@utils/report';

export class BookApi extends ApiBase {
  apiName = 'BookApi';
  
  async getBook(id: number, failOnStatusCode = true): Promise<ApiResponse<IBook>> {
    return await Report.subStep('API: Get book', async () => {
      return await this.GET({
        resource: BOOKING_SERVICE_API.book(id),
        failOnStatusCode: failOnStatusCode,
      }); 
    });
  }

  async createBook(book: IBooking, failOnStatusCode = true): Promise<ApiResponse<IBooking>> {
    return await Report.subStep('API: Create book', async () => {
      const response = await this.POST({
        resource: BOOKING_SERVICE_ENDPOINT,
        failOnStatusCode: failOnStatusCode,
        data: {
          firstname: book.booking.firstname,
          lastname: book.booking.lastname,
          totalprice: book.booking.totalprice,
          depositpaid: book.booking.depositpaid,
          bookingdates: {
            checkin: book.booking.bookingdates.checkin,
            checkout: book.booking.bookingdates.checkout,
          },
          additionalneeds: book.booking.additionalneeds,
        },
      });

      book.bookingid = response.body.bookingid;

      return response;
    });
  }

  async putBook(id: number, book: IBooking): Promise<ApiResponse<IBook>> {
    return await Report.subStep(`API: Put book: ${id}`, async () => {
      return await this.PUT({
        resource: BOOKING_SERVICE_API.book(id),
        failOnStatusCode: book.failOnStatusCode,
        data: {
          firstname: book.booking.firstname,
          lastname: book.booking.lastname,
          totalprice: book.booking.totalprice,
          depositpaid: book.booking.depositpaid,
          bookingdates: {
            checkin: book.booking.bookingdates.checkin,
            checkout: book.booking.bookingdates.checkout,
          },
          additionalneeds: book.booking.additionalneeds,
        },
      });
    });
  }

  async patchBook(id: number, book: IBooking): Promise<ApiResponse<IBook>> {
    return await Report.subStep(`API: Put book: ${id}`, async () => {
      return await this.PATCH({
        resource: BOOKING_SERVICE_API.book(id),
        failOnStatusCode: book.failOnStatusCode,
        data: {
          firstname: book.booking.firstname,
          lastname: book.booking.lastname,
          totalprice: book.booking.totalprice,
          depositpaid: book.booking.depositpaid,
          bookingdates: {
            checkin: book.booking.bookingdates.checkin,
            checkout: book.booking.bookingdates.checkout,
          },
          additionalneeds: book.booking.additionalneeds,
        },
      });
    });
  }

  async deleteBook(id: number, failOnStatusCode = true): Promise<ApiResponse<ResponseParsed>> {
    return await Report.subStep(`API: Delete book: ${id}`, async () => {
      return await this.DELETE({
        resource: BOOKING_SERVICE_API.book(id),
        failOnStatusCode: failOnStatusCode,
      });
    });
  }
}
