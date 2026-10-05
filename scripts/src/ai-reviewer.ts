import { GoogleGenerativeAI } from "@google/generative-ai";
import { execSync } from "child_process";
import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";

// Load environment variables from the workspace root
const envPath = path.resolve(process.cwd(), "../.env");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config(); // fallback to current dir
}

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY is missing in environment variables.");
  process.exit(1);
}

const ai = new GoogleGenerativeAI(apiKey);
const model = ai.getGenerativeModel({
  model: "gemini-3.8-flash",
  systemInstruction: "You are an expert AI code reviewer. Your job is to review git diffs and suggest improvements, flag bugs, and ensure the code follows best practices. Be concise and focus only on the changed lines.",
});

async function main() {
  console.log("Fetching git diff...");
  let diff = "";
  try {
    diff = execSync("git diff --staged", { encoding: "utf-8" });
  } catch (err: any) {
    console.error("Failed to run git diff:", err.message);
    process.exit(1);
  }

  if (!diff.trim()) {
    console.log("No staged changes found. Please `git add` some files before running the reviewer.");
    return;
  }

  console.log("Analyzing changes...");
  try {
    const result = await model.generateContent(`Here is the git diff:\n\n${diff}`);
    console.log("\n=== AI Code Review ===");
    console.log(result.response.text());
    console.log("======================");
  } catch (error: any) {
    console.error("Failed to generate code review:", error.message);
  }
}

main();
