import { Booking } from '../models/booking';

const bookings: Booking[] = [];

export const bookingStore = {
  getAllByRoom(roomId: string): Booking[] {
    return bookings.filter(b => b.roomId === roomId);
  },

  add(booking: Booking): void {
    bookings.push(booking);
  },

  remove(roomId: string, bookingId: string): boolean {
    const index = bookings.findIndex(
      b => b.roomId === roomId && b.id === bookingId
    );
    if (index === -1) return false;
    bookings.splice(index, 1);
    return true;
  }
};
