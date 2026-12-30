import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document { 
  email: string;
  password: string;
  nickname: string;
  points: number;
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;  
}

const userSchema = new Schema<IUser>(
  {
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
      type: String,
      requirred: true,
      select: false,  
    },
    nickname: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 20,  
    },
    points: {
      type: Number,
      default: 5000,  
    },
    profileImage: {
      type: String,  
    },
  },
  {
    timestamps: true,
  }  
);

const User: mongoose.Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);


export default User;

