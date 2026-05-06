import mongoose from "mongoose";

const techStackSchema = new mongoose.Schema({
  category: { type: String, required: true },
  skills: { type: [String], default: [] },
  order: { type: Number, default: 0 },
});

export const TechStack = mongoose.models["TechStack"] ?? mongoose.model("TechStack", techStackSchema);
