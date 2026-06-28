import mongoose, { Schema, Document } from "mongoose";

export const APPOINTMENT_SERVICE_TYPES = [
  "TV Unit Design",
  "Wardrobe Installation",
  "Gypsum Ceiling",
  "Painting & Decoration",
  "Office Partition / Fit-out",
  "Kitchen Design",
  "Residential Interior",
  "Commercial Interior",
  "3D Logo & Signage",
  "General Consultation",
  "Other",
] as const;

export type AppointmentStatus = "new" | "contacted" | "confirmed" | "done" | "cancelled";

export interface IAppointment extends Document {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate?: string;
  notes?: string;
  status: AppointmentStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    name:          { type: String, required: true, trim: true },
    email:         { type: String, required: true, trim: true, lowercase: true },
    phone:         { type: String, required: true, trim: true },
    serviceType:   { type: String, required: true, trim: true },
    preferredDate: { type: String, trim: true },
    notes:         { type: String, trim: true },
    status:        { type: String, enum: ["new", "contacted", "confirmed", "done", "cancelled"], default: "new" },
    adminNotes:    { type: String },
  },
  { timestamps: true },
);

AppointmentSchema.index({ status: 1, createdAt: -1 });

export const Appointment =
  (mongoose.models.Appointment as mongoose.Model<IAppointment>) ||
  mongoose.model<IAppointment>("Appointment", AppointmentSchema);
