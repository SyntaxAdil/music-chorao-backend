import "dotenv/config"
import ImageKit from "@imagekit/nodejs";

const imagekitClient = new ImageKit({
  privateKey: process.env.IMGKIT_KEY,
});

export default imagekitClient;
