import mongoose, { Schema, Model, Types } from "mongoose";

// 구매 기록이다.
// price는 구매 당시의 장당 가격을 복사해 둔다.
// 나중에 판매 글 가격이 바뀌어도, 이미 끝난 거래 금액은 그대로 남아야 한다.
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
