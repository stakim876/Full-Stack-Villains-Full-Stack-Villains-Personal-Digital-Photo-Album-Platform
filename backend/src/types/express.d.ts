export {};

// Express의 Request에는 userId가 원래 없다.
// auth 미들웨어가 토큰에서 꺼낸 사용자 id를 다음 함수로 넘기려면 타입을 확장해야 한다.
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}
