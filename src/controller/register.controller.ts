import { Request, Response } from "express";
import User from "../models/User";
import { StatusCodes } from "http-status-codes";

interface IUserInfo {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  password: string;
}

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, phoneNumber, password, email }: IUserInfo =
      req.body;
    const userEmail = await User.findOne({ email });
    if (userEmail) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "User with this email already exists",
      });
    }

    if (!firstName || !lastName || !phoneNumber || !password || !email) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "All fields are required",
      });
    }

    // create the user
    await User.create({
      email,
      firstName,
      lastName,
      phoneNumber,
      password,
    });

    return res.status(StatusCodes.CREATED).json({
      status: true,
      message: "User created successfully",
    });
  } catch {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Internal server error",
    });
  }
};
