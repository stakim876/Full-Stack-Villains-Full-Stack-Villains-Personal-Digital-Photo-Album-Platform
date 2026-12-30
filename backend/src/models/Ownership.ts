import mongoose, { Schema, Model, Types } from "mongoose";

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
    min: 1, 
  },  
});

OwnershipSchema.index({ userId: 1, cardId: 1 }, { unique: true });

export const Ownership: Model<IOwnership> =
  mongoose.models.Ownership ||
  mongoose.model<IOwnership>("Ownership", OwnershipSchema);
