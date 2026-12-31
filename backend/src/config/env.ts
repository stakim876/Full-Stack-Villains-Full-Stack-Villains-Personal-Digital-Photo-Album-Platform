import dotenv from "dotenv";

// .env 값을 process.env에 올린다.
// 비밀값은 코드에 적지 않고 환경 변수로 분리한다. 면접에서는 "설정과 코드를 왜 나눴는지"로 설명할 수 있다.
dotenv.config();

// .env의 실제 키 이름은 MONGODB_URI다.
// 코드 안의 변수 이름 MONGODB_URL과 헷갈리지 않게, 읽는 키만 URI로 맞춰 두었다.
const MONGODB_URL = process.env.MONGODB_URI;
// JWT 서명에 쓰는 비밀키. 이 값이 바뀌면 기존 로그인 토큰은 모두 무효가 된다.
const JWT_SECRET = process.env.JWT_SECRET;
// 토큰 만료 시간. 값이 없으면 7일로 둔다.
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const PORT = process.env.PORT || "4000";
// 쿠키를 주고받을 프론트 주소. CORS에서 credentials를 쓰려면 origin을 *로 두면 안 된다.
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// 필수 값이 없으면 서버를 시작하지 않는다.
// DB 주소나 서명 키가 없는 상태로 API를 열면, 요청이 들어온 뒤에야 실패해서 원인을 찾기 어렵다.
if (!MONGODB_URL) {
  throw new Error(".env 파일에 MONGODB_URL가 설정되지 않았습니다.");
}

if (!JWT_SECRET) {
  throw new Error(".env 파일에 JWT_SECRET가 설정되지 않았습니다.");
}

export const env = {
  MONGODB_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  PORT,
  CLIENT_ORIGIN,
};
