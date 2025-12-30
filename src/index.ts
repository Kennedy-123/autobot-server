import express from "express";
import connectDB from "./db/dbConnection";
import authRoute from "./routes/auth.route";
import enrollmentRoute from "./routes/enrollment.route";
import morgan from "morgan";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// Logging
app.use(morgan("dev"));

app.use(cors());

app.use(express.json());
app.use("/auth", authRoute);
app.use("/enrollment", enrollmentRoute);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running at http://localhost:${PORT}`);
});
