import mongoose, { Schema, Document } from "mongoose";

export interface IContactMessage extends Document {
  name: string;
  email: string;
  message: string;
  read: boolean;
  adminReply?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactMessageSchema = new Schema<IContactMessage>(
  {
    name:       { type: String, required: true, trim: true },
    email:      { type: String, required: true, trim: true, lowercase: true },
    message:    { type: String, required: true, trim: true },
    read:       { type: Boolean, default: false },
    adminReply: { type: String },
  },
  { timestamps: true },
);

ContactMessageSchema.index({ read: 1, createdAt: -1 });

export const ContactMessage =
  (mongoose.models.ContactMessage as mongoose.Model<IContactMessage>) ||
  mongoose.model<IContactMessage>("ContactMessage", ContactMessageSchema);
