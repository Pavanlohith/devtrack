import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    appliedDate: { type: Date, default: Date.now },
    role: { type: String, default: "" },
    status: { type: String, default: "Applied" },
    jobLink: { type: String, default: "" },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
