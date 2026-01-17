import express, { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(express.json());

interface Booking {
  id: string;
  roomId: string;
  startTime: string;
  endTime: string;
}

const bookings: Booking[] = [];

// Create booking
app.post('/rooms/:roomId/bookings', (req: Request, res: Response) => {
  const { roomId } = req.params;
  const { startTime, endTime } = req.body;

  // Validate input
  if (!startTime || !endTime) {
    return res.status(400).json({ error: 'startTime and endTime are required' });
  }

  const start = new Date(startTime);
  const end = new Date(endTime);
  const now = new Date();

  // Check if start < end
  if (start >= end) {
    return res.status(400).json({ error: 'startTime must be before endTime' });
  }

  // Check if booking is in the past
  if (start < now) {
    return res.status(400).json({ error: 'Cannot book in the past' });
  }

  // Check for overlapping bookings
  const hasOverlap = bookings.some(booking => {
    if (booking.roomId !== roomId) return false;
    const existingStart = new Date(booking.startTime);
    const existingEnd = new Date(booking.endTime);
    return start < existingEnd && end > existingStart;
  });

  if (hasOverlap) {
    return res.status(409).json({ error: 'Booking conflicts with existing booking' });
  }

  // Create booking
  const booking: Booking = {
    id: uuidv4(),
    roomId,
    startTime,
    endTime
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// Delete booking
app.delete('/rooms/:roomId/bookings/:bookingId', (req: Request, res: Response) => {
  const { roomId, bookingId } = req.params;

  const index = bookings.findIndex(b => b.id === bookingId && b.roomId === roomId);

  if (index === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  bookings.splice(index, 1);
  res.status(204).send();
});

// Get all bookings for a room
app.get('/rooms/:roomId/bookings', (req: Request, res: Response) => {
  const { roomId } = req.params;
  const roomBookings = bookings.filter(b => b.roomId === roomId);
  res.json(roomBookings);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});