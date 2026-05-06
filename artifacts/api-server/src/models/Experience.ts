import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  year: { type: Number, required: true },
  current: { type: Boolean, default: false },
  status: { type: String, enum: ["square", "dot"], default: "square" },
  order: { type: Number, default: 0 },
});

export const Experience = mongoose.models["Experience"] ?? mongoose.model("Experience", experienceSchema);
