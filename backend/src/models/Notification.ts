import mongoose, { Schema, Model, Types } from "mongoose";

export type NotificationType =
  | "PURCHASE"
  | "SALE"
  | "EXCHANGE_REQUEST"
  | "EXCHANGE_ACCEPTED"
  | "EXCHANGE_REJECTED";

export interface INotification {
  userId: Types.ObjectId;
  type: NotificationType;
  message: string;
  cardId: Types.ObjectId | null;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "PURCHASE",
        "SALE",
        "EXCHANGE_REQUEST",
        "EXCHANGE_ACCEPTED",
        "EXCHANGE_REJECTED",
      ],
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    cardId: {
      type: Schema.Types.ObjectId,
      ref: "PhotoCard",
      default: null,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const Notification: Model<INotification> =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);
