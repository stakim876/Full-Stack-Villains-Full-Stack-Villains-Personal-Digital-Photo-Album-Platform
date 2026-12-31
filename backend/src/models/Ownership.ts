import mongoose, { Schema, Model, Types } from "mongoose";

// 한 회원이 한 카드를 몇 장 가졌는지 기록한다.
// 카드 문서와 분리해 두면, 구매와 교환은 이 수량만 바꾸면 된다.
export interface IOwnership {
  userId: Types.ObjectId;
  cardId: Types.ObjectId;
  quantity: number;
}

const OwnershipSchema = new Schema<IOwnership>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  cardId: {
    type: Schema.Types.ObjectId,
    ref: "PhotoCard",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    // 0장인 보유는 남기지 않는다. 갤러리에는 1장 이상만 보여 주면 된다.
    min: 1,
  },
});

// 같은 회원이 같은 카드를 두 줄로 갖지 않게 한다.
// 수량이 늘면 새 문서를 만들지 않고 기존 quantity를 올린다.
OwnershipSchema.index({ userId: 1, cardId: 1 }, { unique: true });

export const Ownership: Model<IOwnership> =
  mongoose.models.Ownership ||
  mongoose.model<IOwnership>("Ownership", OwnershipSchema);
