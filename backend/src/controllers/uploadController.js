const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { prisma } = require("../prisma/client");

const uploadPath = process.env.UPLOAD_PATH || "uploads";
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadPath),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({ storage });

async function uploadFile(req, res) {
  if (!req.file) return res.status(400).json({ message: "Arquivo nao enviado" });

  const saved = await prisma.upload.create({
    data: {
      userId: req.auth.userId,
      fileName: req.file.originalname,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size,
      documentId: req.body.documentId || null,
    },
  });

  const url = `/${uploadPath}/${path.basename(req.file.path)}`;
  return res.status(201).json({ ...saved, url });
}

module.exports = { upload, uploadFile };