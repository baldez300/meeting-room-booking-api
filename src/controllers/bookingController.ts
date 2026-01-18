import { Request, Response } from 'express';
import { createBooking } from '../services/bookingService';
import { parseISODate } from '../utils/dateUtils';
import { bookingStore } from '../storage/bookingStore';

export function createBookingHandler(req: Request, res: Response) {
  const { roomId } = req.params;
  const { startTime, endTime } = req.body;

  if (!startTime || !endTime) {
    return res.status(400).json({ error: 'startTime and endTime are required' });
  }

  const start = parseISODate(startTime);
  const end = parseISODate(endTime);

  if (!start || !end) {
    return res.status(400).json({ error: 'Invalid ISO 8601 datetime' });
  }

  try {
    const booking = createBooking(roomId, start, end);
    res.status(201).json({
      ...booking,
      startTime: booking.startTime.toISOString(),
      endTime: booking.endTime.toISOString()
    });
  } catch (e) {
    switch ((e as Error).message) {
      case 'OVERLAP':
        return res.status(409).json({ error: 'Booking overlaps existing one' });
      case 'IN_PAST':
        return res.status(400).json({ error: 'Cannot book in the past' });
      case 'START_AFTER_END':
        return res.status(400).json({ error: 'startTime must be before endTime' });
      default:
        return res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export function listBookingsHandler(req: Request, res: Response) {
  const { roomId } = req.params;
  const bookings = bookingStore.getAllByRoom(roomId).map(b => ({
    ...b,
    startTime: b.startTime.toISOString(),
    endTime: b.endTime.toISOString()
  }));
  res.json(bookings);
}

export function deleteBookingHandler(req: Request, res: Response) {
  const { roomId, bookingId } = req.params;
  const removed = bookingStore.remove(roomId, bookingId);
  if (!removed) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  res.status(204).send();
}
