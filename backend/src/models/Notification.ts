import mongoose, { Schema, Model, Types } from "mongoose";

export type NotificationType =
  | "PURCHASE"
  | "SALE"
  | "EXCHANGE_REQUEST"
  | "EXCHANGE_ACCEPTED"
  | "EXCHANGE_REJECTED";

// 거래가 일어났을 때 받는 사람에게 남기는 알림이다.
// cardId를 같이 저장해 두면, 알림을 눌렀을 때 해당 카드 상세로 이동할 수 있다.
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
      // 상단의 안 읽은 개수는 read가 false인 알림을 세면 된다.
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
