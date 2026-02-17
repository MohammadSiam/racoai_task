import multer from "multer";
import path from "path";
import fs from "fs";
import { env } from "../config/env";
import { MAX_FILE_SIZE, ALLOWED_FILE_TYPES } from "@repo/shared";
import { param } from "../utils/params";

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const projectId = param(req.params.projectId) || "general";
    const taskId = param(req.params.id) || "general";
    const uploadPath = path.join(env.uploadDir, projectId, taskId);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_FILE_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only ZIP files are allowed"));
    }
  },
});
