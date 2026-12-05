export const BOOKING_SERVICE_ENDPOINT = '/booking';

export const BOOKING_SERVICE_API = {
  book: (id: number) => `${BOOKING_SERVICE_ENDPOINT}/${id}`,
};
