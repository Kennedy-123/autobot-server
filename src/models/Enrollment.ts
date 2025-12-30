import mongoose, { Document, Schema } from "mongoose";

export interface IEnrollment extends Document {
  fullName: string;
  email: string;
  phoneNumber: string;
  highestLevelOfEducation?: string;
  yearsOfExperience?: string;
  learningGoals: string;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    highestLevelOfEducation: {
      type: String,
      required: false,
    },
    yearsOfExperience: {
      type: String,
      required: false,
    },
    learningGoals: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Enrollment = mongoose.model<IEnrollment>("Enrollment", EnrollmentSchema);

export default Enrollment;
