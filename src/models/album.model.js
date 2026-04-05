import mongoose, { Schema } from "mongoose";

const albumSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  musics: [
    {
      type: Schema.Types.ObjectId,
      ref: "MusicModel",
    },
  ],
  artist: {
    type: Schema.Types.ObjectId,
    ref: "UserModel",
    required: true,
  },
});

const AlbumModel = mongoose.model("AlbumModel", albumSchema);
export default AlbumModel;
