import mongoose, { Schema, Document } from "mongoose";

export type OrderStatus = "pending" | "dispatched" | "delivered";

export interface IOrderItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  img: string;
  quantity: number;
}

export interface IOrder extends Document {
  orderRef: string;
  userId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  phone: string;
  address: string;
  area: string;
  notes?: string;
  paymentMethod: string;
  items: IOrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: String, required: true },
    name:      { type: String, required: true },
    category:  { type: String, required: true },
    price:     { type: Number, required: true, min: 0 },
    img:       { type: String, required: true },
    quantity:  { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const OrderSchema = new Schema<IOrder>(
  {
    orderRef:      { type: String, required: true, unique: true },
    userId:        { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName:      { type: String, required: true, trim: true },
    userEmail:     { type: String, required: true, trim: true, lowercase: true },
    phone:         { type: String, required: true, trim: true },
    address:       { type: String, required: true, trim: true },
    area:          { type: String, required: true, trim: true },
    notes:         { type: String, trim: true },
    paymentMethod: { type: String, required: true },
    items:         { type: [OrderItemSchema], required: true },
    total:         { type: Number, required: true, min: 0 },
    status: {
      type:    String,
      enum:    ["pending", "dispatched", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true },
);

OrderSchema.index({ userId: 1, createdAt: -1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ orderRef: 1 });

if (process.env.NODE_ENV === "development") {
  delete (mongoose.models as Record<string, unknown>).Order;
}

export const Order =
  (mongoose.models.Order as mongoose.Model<IOrder>) ||
  mongoose.model<IOrder>("Order", OrderSchema);
