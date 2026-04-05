import mongoose, { Schema } from "mongoose";

const musicSchema = new mongoose.Schema({
  uri: {
    type: String,
    required: true,
  },
  thumbnail: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "UserModel",
  },
});

musicSchema.index({ artist: 1, uri: 1 ,thumbnail:1}, { unique: true });

const MusicSchema = mongoose.model("MusicSchema", musicSchema);
export default MusicSchema;
