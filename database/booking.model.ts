import "server-only";

import { model, models, Schema, Types, type Model } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Event } from "./event.model";

interface BookingRecord {
  eventId: Types.ObjectId;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bookingSchema = new Schema<BookingRecord>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [emailPattern, "Please provide a valid email address."],
    },
  },
  { timestamps: true },
);

bookingSchema.pre("save", async function () {
  // Ensure the lookup runs against an active database connection.
  await connectToDatabase();

  // Reject bookings that reference an event that is not in the database.
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Cannot create a booking for an event that does not exist.");
  }
});

export const Booking: Model<BookingRecord> =
  (models.Booking as Model<BookingRecord> | undefined) ??
  model<BookingRecord>("Booking", bookingSchema);
