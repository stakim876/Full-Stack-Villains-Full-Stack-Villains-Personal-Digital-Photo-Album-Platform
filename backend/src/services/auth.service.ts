import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/user.model";
import AppError from "../utils/AppError";
import { env } from "../config/env";
import { LoginInput, RegisterInput } from "../schemas/auth.schema";

const createToken = (userId: string): string => {
  return jwt.sign({ userId }, env.JWT_SECRET, {
    expiresIn: 60 * 60 * 24 * 7,
  });
};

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

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    throw new AppError("이미 가입한 이메일입니다.", 400);
  }

  const existingNickname = await User.findOne({ nickname: data.nickname });
  if (existingNickname) {
    throw new AppError("이미 쓰는 닉네임입니다.", 400);
  }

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
  const user = await User.findOne({
    email: data.email.toLowerCase(),
  }).select("+password");

  if (!user) {
    throw new AppError("이메일 또는 비밀번호가 올바르지 않습니다.", 401);
  }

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

  if (!user) {
    throw new AppError("로그인이 필요합니다.", 401);
  }

  return toPublicUser(user);
};