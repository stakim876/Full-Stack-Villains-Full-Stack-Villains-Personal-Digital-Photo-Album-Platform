import mongoose, { Schema, Model, Types } from "mongoose";

export type ExchangeStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELED";

// 판매 중인 카드와 내가 가진 카드를 맞바꾸자는 요청이다.
// 교환은 포인트를 움직이지 않고, 상태만 PENDING에서 끝 상태로 바뀐다.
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
      // 상태를 문자열로 제한해, 수락된 요청을 다시 수락하는 식의 잘못된 값을 막는다.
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
