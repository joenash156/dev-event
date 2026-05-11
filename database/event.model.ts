import mongoose, { Document, Schema, Model } from 'mongoose';

/**
 * Event document interface - ensures type safety when working with Event documents
 */
interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: 'online' | 'offline' | 'hybrid';
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      sparse: true,
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      minlength: [10, 'Description must be at least 10 characters long'],
    },
    overview: {
      type: String,
      required: [true, 'Event overview is required'],
      minlength: [10, 'Overview must be at least 10 characters long'],
    },
    image: {
      type: String,
      required: [true, 'Event image is required'],
    },
    venue: {
      type: String,
      required: [true, 'Event venue is required'],
    },
    location: {
      type: String,
      required: [true, 'Event location is required'],
    },
    date: {
      type: String,
      required: [true, 'Event date is required'],
      validate: {
        validator: (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value),
        message: 'Date must be in YYYY-MM-DD format',
      },
    },
    time: {
      type: String,
      required: [true, 'Event time is required'],
      validate: {
        validator: (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
        message: 'Time must be in HH:mm format (24-hour)',
      },
    },
    mode: {
      type: String,
      enum: {
        values: ['online', 'offline', 'hybrid'],
        message: 'Mode must be online, offline, or hybrid',
      },
      required: [true, 'Event mode is required'],
    },
    audience: {
      type: String,
      required: [true, 'Event audience is required'],
    },
    agenda: {
      type: [String],
      required: [true, 'Event agenda is required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message: 'Agenda must contain at least one item',
      },
    },
    organizer: {
      type: String,
      required: [true, 'Event organizer is required'],
    },
    tags: {
      type: [String],
      required: [true, 'Event tags are required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message: 'Tags must contain at least one item',
      },
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook: Generate slug from title and normalize date/time formats
 * - Only regenerate slug if title changes (prevents unnecessary updates)
 * - Normalize date to ISO format (YYYY-MM-DD)
 * - Ensure time is in HH:MM format
 */
eventSchema.pre('save', async function () {
  // Generate slug only if title is new or modified
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  // Normalize date to ISO format (YYYY-MM-DD)
  if (this.isModified('date')) {
    const dateObj = new Date(this.date);
    if (!isNaN(dateObj.getTime())) {
      this.date = dateObj.toISOString().split('T')[0];
    }
  }

  // Normalize time to HH:MM format
  if (this.isModified('time')) {
    const timeMatch = this.time.match(/^(\d{1,2}):(\d{2})/);
    if (timeMatch) {
      const hours = String(parseInt(timeMatch[1], 10)).padStart(2, '0');
      const minutes = timeMatch[2];
      this.time = `${hours}:${minutes}`;
    }
  }

  // No next() call needed for async pre middleware
});

// Create model with unique index on slug
const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>('Event', eventSchema);

export { Event };
export type { IEvent };
