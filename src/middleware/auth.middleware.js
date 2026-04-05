import "dotenv/config";
import jwt from "jsonwebtoken";

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_KEY);

    if (decode.role !== "artist") {
      return res
        .status(403) // 403 is better for "not allowed"
        .json({ message: "This user is not allowed to create a music" });
    }

    req.user = decode;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export default { authArtist };
