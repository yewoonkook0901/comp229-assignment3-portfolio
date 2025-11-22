// server/models/education.model.js
import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  school: { type: String, required: true },
  program: { type: String, required: true },
  startYear: { type: Number, required: true },
  endYear: { type: Number, required: true },
});

export default mongoose.model("Education", EducationSchema);
