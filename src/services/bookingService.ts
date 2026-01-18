import { v4 as uuidv4 } from 'uuid';
import { bookingStore } from '../storage/bookingStore';
import { Booking } from '../models/booking';
import { isOverlapping } from '../utils/dateUtils';

export function createBooking(
  roomId: string,
  start: Date,
  end: Date
): Booking {
  const now = new Date();

  if (start >= end) {
    throw new Error('START_AFTER_END');
  }

  if (start.getTime() < now.getTime() - 60_000) {
    throw new Error('IN_PAST');
  }

  const existing = bookingStore.getAllByRoom(roomId);

  for (const booking of existing) {
    if (isOverlapping(start, end, booking.startTime, booking.endTime)) {
      throw new Error('OVERLAP');
    }
  }

  const booking: Booking = {
    id: uuidv4(),
    roomId,
    startTime: start,
    endTime: end
  };

  bookingStore.add(booking);
  return booking;
}
