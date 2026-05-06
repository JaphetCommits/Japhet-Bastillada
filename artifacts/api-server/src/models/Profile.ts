import mongoose from "mongoose";

const badgeSchema = new mongoose.Schema({
  label: { type: String, required: true },
  color: { type: String, default: "blue" },
});

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, default: "" },
  title: { type: String, default: "" },
  bio: { type: [String], default: [] },
  avatar: { type: String, default: "" },
  email: { type: String, default: "" },
  calendarUrl: { type: String, default: "" },
  blogUrl: { type: String, default: "" },
  badges: { type: [badgeSchema], default: [] },
});

export const Profile = mongoose.models["Profile"] ?? mongoose.model("Profile", profileSchema);
