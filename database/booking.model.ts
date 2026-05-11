import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { Event } from './event.model';

/**
 * Booking document interface - ensures type safety when working with Booking documents
 */
interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
      index: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook: Validate that the referenced event exists
 * Prevents orphaned bookings by ensuring the event is present in the database
 */
bookingSchema.pre('save', async function () {
  // Skip validation if eventId hasn't changed
  if (!this.isModified('eventId')) {
    return;
  }

  try {
    const eventExists = await Event.findById(this.eventId);
    if (!eventExists) {
      throw new Error('Referenced event does not exist');
    }
    // Event exists, continue
  } catch (error) {
    throw error;
  }
});

// Ensure one booking per event per email
bookingSchema.index({ eventId: 1, email: 1 }, { unique: true, name: 'unique_event_email' });

/**
 * Note: Event existence validation and atomic booking creation should be handled
 * in the booking service layer using mongoose sessions/transactions to prevent
 * TOCTOU (Time-of-Check-Time-of-Use) race conditions. Schema-level pre-save hooks
 * cannot guarantee atomicity. Move validation logic to: service.createBooking(eventId, email)
 * which wraps Event.findById + Booking.create in a single transaction.
 */

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);

export { Booking };
export type { IBooking };
