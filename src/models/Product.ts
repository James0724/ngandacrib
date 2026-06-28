import mongoose, { Schema, Document } from "mongoose";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export interface ProductImageDoc {
  url: string;
  publicId: string;
  isCover: boolean;
}

export interface ProductPropertyDoc {
  key: string;
  value: string;
}

export interface IProduct extends Document {
  name: string;
  description: string;
  category: string;
  price: number;
  buyingPrice: number;
  images: ProductImageDoc[];
  properties: ProductPropertyDoc[];
  quantity: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductImageSchema = new Schema<ProductImageDoc>(
  {
    url:      { type: String, required: true },
    publicId: { type: String, required: true },
    isCover:  { type: Boolean, default: false },
  },
  { _id: false },
);

const ProductPropertySchema = new Schema<ProductPropertyDoc>(
  {
    key:   { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const ProductSchema = new Schema<IProduct>(
  {
    name:        { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true },
    category:    { type: String, required: true, enum: PRODUCT_CATEGORIES },
    price:       { type: Number, required: true, min: 0 },
    buyingPrice: { type: Number, required: true, min: 0, default: 0 },
    images: {
      type:     [ProductImageSchema],
      required: true,
      validate: {
        validator: (v: ProductImageDoc[]) => v.length >= 1 && v.length <= 3,
        message:   "A product must have between 1 and 3 images",
      },
    },
    properties: { type: [ProductPropertySchema], default: [] },
    quantity:   { type: Number, required: true, min: 0, default: 0 },
    featured:   { type: Boolean, default: false },
  },
  { timestamps: true },
);

ProductSchema.index({ category: 1, createdAt: -1 });
ProductSchema.index({ featured: 1 });

// In development, always recompile the model so HMR schema changes take effect
// without requiring a full server restart.
if (process.env.NODE_ENV === "development") {
  delete (mongoose.models as Record<string, unknown>).Product;
}

export const Product =
  (mongoose.models.Product as mongoose.Model<IProduct>) ||
  mongoose.model<IProduct>("Product", ProductSchema);
