import mongoose, { Document, Schema } from "mongoose";

// 회원 문서의 타입이다.
// password는 해시된 값만 저장한다. 평문 비밀번호는 DB에 남기지 않는다.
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
      // unique는 같은 이메일로 두 계정이 생기는 것을 DB 단계에서 막는다.
      unique: true,
      // 대소문자만 다른 이메일을 다른 계정으로 보지 않게 소문자로 저장한다.
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      requirred: true,
      // 기본 조회에서 비밀번호 해시를 빼 둔다.
      // 로그인할 때만 select("+password")로 다시 가져온다. 응답에 해시가 섞여 나가는 실수를 줄이려는 설정이다.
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
      // 가입 시 지급하는 시작 포인트. 계획에서 정한 값은 5,000이다.
      default: 5000,
    },
    profileImage: {
      type: String,
    },
  },
  {
    // createdAt, updatedAt을 mongoose가 자동으로 넣는다.
    timestamps: true,
  }
);

// 개발 중 파일이 다시 로드되면 같은 모델을 두 번 등록하려다 오류가 난다.
// 이미 등록된 모델이 있으면 그것을 재사용한다.
const User: mongoose.Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
