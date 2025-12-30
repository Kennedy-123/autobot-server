import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import User from "../models/User";

interface ILoginInfo {
  email: string;
  password: string;
}

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password }: ILoginInfo = req.body;
    // check if the user exists
    const user = await User.findOne({ email });
    if (!email || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "Please provide both email and password",
      });
    } else if (!user) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "User not found",
      });
    }

    // compare the password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        status: false,
        message: "Invalid credentials",
      });
    }

    // generate a token
    const token = jwt.sign({ id: user?._id }, process.env.JWT_SECRET!, {
      expiresIn: "12h",
    });

    return res.status(StatusCodes.OK).json({
      status: true,
      message: "User logged in successfully",
      token,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Internal server error",
    });
  }
};
