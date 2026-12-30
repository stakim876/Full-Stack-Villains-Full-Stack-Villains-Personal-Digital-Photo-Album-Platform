import mongoose, { Schema, Model, Types } from "mongoose";

export interface IPurchase {
  listingId: Types.ObjectId;
  buyerId: Types.ObjectId;
  quantity: number;
  price: number;
  total: number;
  createdAt: Date;  
}

const PurchaseSchma = new Schema<IPurchase>(
  {
    listingId: {
      type: Schema.Types.ObjectId,
      ref: "Listing",
      required: true,  
    },
    buyerId: {
      type: Schema.Types.ObjectId,
      ref: "User",  
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,  
    },
    price: {
      type: Number,  
      required: true,
      min: 1,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }  
);

export const Purchase: Model<IPurchase> = 
  mongoose.models.Purchase ||
  mongoose.model<IPurchase>("Purchase", PurchaseSchma);