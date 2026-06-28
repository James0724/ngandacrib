import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  rating: number;
  comment: string;
  approved: boolean;
  adminReply?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    userId:     { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName:   { type: String, required: true, trim: true },
    rating:     { type: Number, required: true, min: 1, max: 5 },
    comment:    { type: String, required: true, trim: true, maxlength: 2000 },
    approved:   { type: Boolean, default: false },
    adminReply: { type: String, trim: true },
  },
  { timestamps: true },
);

ReviewSchema.index({ approved: 1, createdAt: -1 });
ReviewSchema.index({ userId: 1 });

export const Review =
  (mongoose.models.Review as mongoose.Model<IReview>) ||
  mongoose.model<IReview>("Review", ReviewSchema);
