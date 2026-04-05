import "dotenv/config";
import MusicSchema from "../models/music.model.js";

// import jwt from "jsonwebtoken";
import imagekitClient from "./../utils/imagekit.js";
import AlbumModel from "./../models/album.model.js";

const createMusic = async (req, res) => {
  const { title } = req.body;
  const file = req.files["uri"]?.[0];
  const thumbnail = req.files["thumbnail"]?.[0];
  if (!file || !thumbnail || !title)
    return res.status(400).json({ message: "Invalid credentials" });
  const decode = req.user;

  try {
    const music = await imagekitClient.files.upload({
      file: file.buffer.toString("base64"),
      fileName: Date.now() + "-" + file.originalname,

      folder: "spotify/music",
    });

    const uploadImage = await imagekitClient.files.upload({
      file: thumbnail.buffer.toString("base64"),
      fileName: Date.now() + "-" + thumbnail.originalname,
      folder: "spotify/music/thumbnail",
    });
    const alreadyexistsMusic = await MusicSchema.findOne({
      artist: decode.id,
      title: title,
      uri: music.url,
    });
    if (alreadyexistsMusic) {
      return res.status(400).json({ message: "Music Already exists" });
    }
    const newMusic = await MusicSchema.create({
      uri: music.url,
      title: title,
      thumbnail: uploadImage.url,
      artist: decode.id,
      userF: decode.id,
    });

    res.status(201).json({
      message: "Music uploaded",
      data: newMusic,
    });
  } catch (error) {
    res.status(500).json({
      message: "Upload failed",
      error,
    });
  }
};

const createAlbum = async (req, res) => {
  // AlbumModel
  const { title, musics } = req.body;
  const decode = req.user;
  try {
    const album = await AlbumModel.create({
      title,
      artist: decode.id,
      musics,
    });

    res.status(201).json({
      mesage: "Album created",
      data: album,
    });
  } catch (error) {
    res.status(500).json({ message: "Album creation failed", error });
  }
};

const getMusics = async (req, res) => {
  const musics = await MusicSchema.find()
    .limit(4)
    .skip(2)
    .populate("artist", "username ");

  res.status(200).json({ message: "Musics fetched sucessfull", data: musics });
};
const getAlbum = async (req, res) => {
  const albums = await AlbumModel.find().populate("artist", "username ");

  res.status(200).json({ message: "Album fetched sucessfull", data: albums });
};
const getParticularAlbum = async (req, res) => {
  const { albumId } = req.params;

  const album = await AlbumModel.findById(albumId);

  res.status(200).json({ message: "Album fetched successfull", data: album });
};
export default {
  createMusic,
  createAlbum,
  getMusics,
  getAlbum,
  getParticularAlbum,
};
