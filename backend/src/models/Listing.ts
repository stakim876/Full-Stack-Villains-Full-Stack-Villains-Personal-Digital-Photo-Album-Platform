import mongoose, { Schema, Model, Types } from "mongoose";

// 마켓에 올라간 판매 글이다.
// quantity는 처음 올린 수량, remaining은 아직 팔리지 않은 수량이다.
// 판매 등록 시 보유 수량에서 remaining만큼 빼 두어야, 같은 카드를 이중으로 팔 수 없다.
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
      // 0이면 품절이다. 문서를 바로 지우지 않고 남은 수량으로 판매 가능 여부를 판단할 수 있다.
      min: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const Listing: Model<IListing> =
  mongoose.models.Listing || mongoose.model<IListing>("Listing", ListingSchema);
