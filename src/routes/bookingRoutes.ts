import { Router } from 'express';
import {
  createBookingHandler,
  listBookingsHandler,
  deleteBookingHandler
} from '../controllers/bookingController';

const router = Router();

router.post('/rooms/:roomId/bookings', createBookingHandler);
router.get('/rooms/:roomId/bookings', listBookingsHandler);
router.delete('/rooms/:roomId/bookings/:bookingId', deleteBookingHandler);

export default router;
