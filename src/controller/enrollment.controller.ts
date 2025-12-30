import { Request, Response } from "express";
import Enrollment from "../models/Enrollment";
import { StatusCodes } from "http-status-codes";

interface IEnrollmentInfo {
  fullName: string;
  email: string;
  phoneNumber: string;
  highestLevelOfEducation?: string;
  yearsOfExperience?: string;
  learningGoals: string;
}

export const createEnrollment = async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      highestLevelOfEducation,
      yearsOfExperience,
      learningGoals,
    }: IEnrollmentInfo = req.body;

    const existingEnrollment = await Enrollment.findOne({ email });
    if (existingEnrollment) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "An enrollment with this email already exists",
      });
    }

    if (!fullName || !email || !phoneNumber || !learningGoals) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        status: false,
        message: "Required fields are missing",
      });
    }

    // create the enrollment
    await Enrollment.create({
      fullName,
      email,
      phoneNumber,
      highestLevelOfEducation,
      yearsOfExperience,
      learningGoals,
    });

    return res.status(StatusCodes.CREATED).json({
      status: true,
      message: "Enrollment created successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Internal server error",
    });
  }
};
