import express from "express";
import authController from "../controller/music.controller.js";
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
});
const router = express.Router();

router.post(
  "/new-music",
  upload.fields([
    { name: "uri", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  authController.createMusic,
);
router.post("/new-album", authController.createAlbum);
router.get("/", authController.getMusics);
router.get("/albums", authController.getAlbum);
router.get("/album/:albumId", authController.getParticularAlbum);

export default router;
