import { ApiBase } from '@api/base';
import { BOOKING_SERVICE_API, BOOKING_SERVICE_ENDPOINT } from '@constants/api/book-service';
import { IBook, IBooking } from '@constants/book';
import { Report } from '@utils/report';

export class BookApi extends ApiBase {
  apiName = 'BookApi';
  
  async createBook(book: IBooking): Promise<IBooking> {
    return await Report.subStep('API: Create book', async () => {
      const response = await this.POST({
        resource: BOOKING_SERVICE_ENDPOINT,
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

      book.bookingid = response.bookingid;

      return response;
    });
  }

  async getBook(id: number): Promise<IBook> {
    return await Report.subStep('API: Get book', async () => {
      return await this.GET({
        resource: BOOKING_SERVICE_API.book(id),
      }); 
    });
  }

  async deleteBook(id: number) {
    return await Report.subStep(`API: Delete book: ${id}`, async () => {
      await this.DELETE({
        resource: BOOKING_SERVICE_API.book(id),
      });
    });
  }
}
