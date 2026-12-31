import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/user.model";
import AppError from "../utils/AppError";
import { env } from "../config/env";
import { LoginInput, RegisterInput } from "../schemas/auth.schema";

// 로그인 상태를 유지할 토큰을 만든다.
// payload에는 비밀번호를 넣지 않고 사용자 id만 넣는다. 토큰은 서명되어 있을 뿐 암호화된 저장소가 아니다.
const createToken = (userId: string): string => {
  return jwt.sign({ userId }, env.JWT_SECRET, {
    // 초 단위 만료. 7일이 지나면 다시 로그인해야 한다.
    expiresIn: 60 * 60 * 24 * 7,
  });
};

// 클라이언트에 보내도 되는 회원 정보만 고른다.
// 비밀번호 해시는 여기서 제외한다.
const toPublicUser = (user: {
  _id: { toString(): string };
  email: string;
  nickname: string;
  points: number;
}) => ({
  id: user._id.toString(),
  email: user.email,
  nickname: user.nickname,
  points: user.points,
});

export const registerUser = async (data: RegisterInput) => {
  const email = data.email.toLowerCase();

  // 이메일과 닉네임 중복을 먼저 확인한다.
  // unique 인덱스만 믿으면 DB 오류 메시지가 그대로 사용자에게 나갈 수 있다.
  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    throw new AppError("이미 가입한 이메일입니다.", 400);
  }

  const existingNickname = await User.findOne({ nickname: data.nickname });
  if (existingNickname) {
    throw new AppError("이미 쓰는 닉네임입니다.", 400);
  }

  // 12는 salt round다. 숫자가 클수록 해시가 느려져 무차별 대입 비용이 커진다.
  const hashedPassword = await bcrypt.hash(data.password, 12);

  try {
    const user = await User.create({
      email,
      password: hashedPassword,
      nickname: data.nickname,
    });

    return {
      token: createToken(user._id.toString()),
      user: toPublicUser(user),
    };
  } catch (error) {
    // 동시에 같은 이메일로 가입하면 앞의 조회를 둘 다 통과할 수 있다.
    // 그때는 unique 인덱스가 11000 오류를 내고, 여기서 같은 안내 문구로 바꾼다.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      throw new AppError("이미 가입한 이메일입니다.", 400);
    }

    throw error;
  }
};

export const loginUser = async (data: LoginInput) => {
  // password는 스키마에서 select: false라서, 비교할 때만 명시적으로 가져온다.
  const user = await User.findOne({
    email: data.email.toLowerCase(),
  }).select("+password");

  // 이메일이 없는 경우와 비밀번호가 틀린 경우를 같은 문구로 응답한다.
  // 문구를 나누면 어떤 이메일이 가입되어 있는지 확인할 수 있다.
  if (!user) {
    throw new AppError("이메일 또는 비밀번호가 올바르지 않습니다.", 401);
  }

  // 입력한 평문을 다시 해시해 저장된 해시와 비교한다. 해시를 원래 비밀번호로 되돌리지는 않는다.
  const isPasswordValid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordValid) {
    throw new AppError("이메일 또는 비밀번호가 올바르지 않습니다.", 401);
  }

  return {
    token: createToken(user._id.toString()),
    user: toPublicUser(user),
  };
};

export const getMe = async (userId: string) => {
  const user = await User.findById(userId);

  // 토큰은 유효해도 그 사이 회원이 삭제되었을 수 있다.
  if (!user) {
    throw new AppError("로그인이 필요합니다.", 401);
  }

  return toPublicUser(user);
};
