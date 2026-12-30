import mongoose, { Schema, Model, Types } from "mongoose";

export type ExchangeStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELED";

export interface IExchange {
  listingId: Types.ObjectId;
  offererId: Types.ObjectId;
  offerCardId: Types.ObjectId;
  quantity: number;
  status: ExchangeStatus;
  createdAt: Date;
}

const ExchangeSchema = new Schema<IExchange>(
  {
    listingId: {
      type: Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    offererId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    offerCardId: {
      type: Schema.Types.ObjectId,
      ref: "PhotoCard",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "REJECTED", "CANCELED"],
      default: "PENDING",
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const Exchange: Model<IExchange> =
  mongoose.models.Exchange ||
  mongoose.model<IExchange>("Exchange", ExchangeSchema);