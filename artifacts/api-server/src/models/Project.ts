import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  url: { type: String, default: "" },
  tags: { type: [String], default: [] },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
});

export const Project = mongoose.models["Project"] ?? mongoose.model("Project", projectSchema);
