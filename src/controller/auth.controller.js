import "dotenv/config";
import jwt from "jsonwebtoken";
import UserModel from "./../models/user.model.js";
import bcrypt from "bcryptjs";

async function registerUser(req, res) {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res.status(401).json({
      message: "Invalid Creadentials",
    });
  }

  try {
    const existEmail = await UserModel.findOne({
      $or: [{ email }, { username }],
    });
    if (existEmail) {
      return res.status(401).json({
        message: "User already exists",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      username,
      email,
      password: hashPassword,
      role,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_KEY,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, { httpOnly: true });

    res.status(201).json({
      message: "Registration complete",
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Registration Failed", error });
  }
}

async function loginUser(req, res) {
  const { username, email, password } = req.body;

  const user = await UserModel.findOne({
    $or: [{ email }, { username }],
  });

  if (!user) {
    return res.status(404).json({ message: "User Not Found!" });
  }
  try {
    const passFind = await bcrypt.compare(password, user.password);

    // const token = req.cookies.token;
    // const decode = jwt.verify(token, process.env.JWT_KEY);

    if (!passFind) {
      return res.status(401).json({
        message: "Login Failed",
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_KEY,
      { expiresIn: "1d" },
    );
    res.cookie("token", token, { httpOnly: true });
    res.status(200).json({
      message: "Login Successfull",
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong!",
    });
  }
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "User logout sucessfully" });
}
export default { registerUser, loginUser, logoutUser };
