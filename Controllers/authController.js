const UserModel = require("../Models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const signupApi = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    return res.status(400).json({
        success: false,
        message: "Invalid email format"
    });
}

    const UserExist = await UserModel.findOne({ email });

    if (UserExist) {
      return res.status(500).json({
        success: false,
        message: "User already Present",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const User = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      role,
    });
    return res.status(200).json({
      success: true,
      message: "User Registered Successfully",
      User,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Unable to Register User",
    });
  }
};

const loginApi = async (req, res) => {
  try {
    const { email, password } = req.body;

    const User = await UserModel.findOne({ email });

    if (!User) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    const passwordMatch = await bcrypt.compare(password, User.password);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Credentials not matched",
      });
    }

    const token = jwt.sign(
      { id: User._id, role: User.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.status(200).json({
      success: true,
      message: "Login successfully",
      token,
      User,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Unable to login",
    });
  }
};

module.exports = { loginApi, signupApi };
