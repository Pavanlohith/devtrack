import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    count: { type: Number, required: true, default: 1 },
    date: { type: Date, default: Date.now },
    problemName: { type: String, default: "" },
    platform: { type: String, default: "" },
    topic: { type: String, default: "" },
    difficulty: { type: String, default: "" },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Problem", problemSchema);
