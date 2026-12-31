import fs from "fs";
import path from "path";
import multer from "multer";
import AppError from "../utils/AppError";

const uploadDir = path.join(process.cwd(), "uploads");

// 폴더가 없으면 첫 업로드에서 저장이 실패한다. 서버가 켜질 때 미리 만들어 둔다.
fs.mkdirSync(uploadDir, { recursive: true });

// 계획에서 정한 형식만 받는다. 실행 파일이나 문서가 이미지처럼 저장되지 않게 한다.
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  // 원래 파일 이름을 그대로 쓰면 같은 이름이 덮어써질 수 있다.
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  // 5MB를 넘으면 multer가 저장을 멈춘다. 큰 파일이 디스크를 채우지 않게 한다.
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
      cb(new AppError("이미지를 첨부하세요.", 400));
      return;
    }
    cb(null, true);
  },
});

export default upload;
