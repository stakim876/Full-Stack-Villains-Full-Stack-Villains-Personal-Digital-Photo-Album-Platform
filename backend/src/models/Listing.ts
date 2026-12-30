import mongoose, { Schema, Model, Types } from "mongoose";

export interface IListing {
  sellerId: Types.ObjectId;
  cardId: Types.ObjectId;
  price: number;
  quantity: number;
  remaining: number;
  createdAt: Date;  
}

const ListingSchema = new Schema<IListing>(
  {
    sellerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,  
    },
    cardId: {
      type: Schema.Types.ObjectId,
      ref: "PhotoCard",
      required: true,  
    },
    price: {
      type: Number,
      required: true,  
      min: 1,
    },
    quantity: {
      type: Number,
      required: true,  
      min: 1, 
    },
    remaining: {
      type: Number,
      required: true,
      min: 0,  
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);  

export const Listing: Model<IListing> = 
  mongoose.models.Listing || mongoose.model<IListing>("Listing", ListingSchema);