import mongoose, { Schema, Model, Types } from "mongoose";

export type CardGrade = "COMMON" | "RARE" | "SUPER_RARE" | "LEGENDARY";
export type CardGenre = "IDOL" | "SPORTS" | "ANIME" | "ACTOR";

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
