// 일반 Error와 구분하기 위한 클래스다.
// statusCode를 같이 들고 다녀야, 오류 미들웨어가 400인지 401인지 판단할 수 있다.
class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);

    this.statusCode = statusCode;
    this.name = "AppError";

    // 생성자 호출 위치부터 스택을 남겨, 오류가 어느 서비스에서 났는지 추적하기 쉽게 한다.
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
