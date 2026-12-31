import mongoose, { Schema, Model } from "mongoose";

// 회원 모델의 다른 초안이다.
// 인증 코드는 user.model.ts를 사용한다. 두 파일이 모두 "User"라는 이름으로 모델을 등록하므로, 함께 import하면 충돌할 수 있다.
export interface IUser {
  email: string;
  passwordHash: string;
  nickname: string;
  points: number;
  lastPointAt: Date | null;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // 필드 이름을 passwordHash로 두면, 저장된 값이 평문이 아니라 해시라는 점이 드러난다.
    passwordHash: {
      type: String,
      required: true,
    },
    nickname: {
      type: String,
      required: true,
      unique: true,
      minlength: 2,
      maxlength: 10,
      trim: true,
    },
    points: {
      type: Number,
      default: 5000,
    },
    lastPointAt: {
      type: Date,
      // 랜덤 포인트를 오늘 이미 받았는지 비교할 때 쓴다.
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const User: mongoose.Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
