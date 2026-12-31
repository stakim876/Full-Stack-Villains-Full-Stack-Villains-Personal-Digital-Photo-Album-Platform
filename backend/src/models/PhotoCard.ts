import mongoose, { Schema, Model, Types } from "mongoose";

export type CardGrade = "COMMON" | "RARE" | "SUPER_RARE" | "LEGENDARY";
export type CardGenre = "IDOL" | "SPORTS" | "ANIME" | "ACTOR";

// 포토카드 자체의 정보다.
// 누가 몇 장 가졌는지는 이 문서가 아니라 Ownership에 둔다.
// 카드 정보와 보유 수량을 한 문서에 넣으면, 구매나 교환 때 같은 카드를 여러 번 복사하게 된다.
export interface IPhotoCard {
  creatorId: Types.ObjectId;
  name: string;
  grade: CardGrade;
  genre: CardGenre;
  description: string;
  imageUrl: string;
  createdAt: Date;
}

const PhotoCardSchema = new Schema<IPhotoCard>(
  {
    creatorId: {
      type: Schema.Types.ObjectId,
      // ref는 이 id가 User 문서를 가리킨다는 표시다. 나중에 populate로 회원 정보를 붙일 수 있다.
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      maxlength: 30,
      trim: true,
    },
    grade: {
      type: String,
      // enum으로 막아 두면 목록에 없는 등급이 저장되지 않는다.
      enum: ["COMMON", "RARE", "SUPER_RARE", "LEGENDARY"],
      required: true,
    },
    genre: {
      type: String,
      enum: ["IDOL", "SPORTS", "ANIME", "ACTOR"],
      required: true,
    },
    description: {
      type: String,
      required: true,
      maxlength: 200,
    },
    imageUrl: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const PhotoCard: Model<IPhotoCard> =
  mongoose.models.PhotoCard ||
  mongoose.model<IPhotoCard>("PhotoCard", PhotoCardSchema);
