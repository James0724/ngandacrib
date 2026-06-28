import mongoose, { Schema, Document } from "mongoose";

export interface ICallback extends Document {
  name: string;
  phone: string;
  status: "pending" | "called";
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CallbackSchema = new Schema<ICallback>(
  {
    name:       { type: String, required: true, trim: true },
    phone:      { type: String, required: true, trim: true },
    status:     { type: String, enum: ["pending", "called"], default: "pending" },
    adminNotes: { type: String },
  },
  { timestamps: true },
);

CallbackSchema.index({ status: 1, createdAt: -1 });

export const Callback =
  (mongoose.models.Callback as mongoose.Model<ICallback>) ||
  mongoose.model<ICallback>("Callback", CallbackSchema);
