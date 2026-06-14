import express from "express";
import Problem from "../models/Problem.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const problems = await Problem.find().sort({ date: -1 });
  res.json(problems);
});

router.post("/", async (req, res) => {
  try {
    const problem = await Problem.create(req.body);
    res.status(201).json(problem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  const problem = await Problem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(problem);
});

router.delete("/:id", async (req, res) => {
  await Problem.findByIdAndDelete(req.params.id);
  res.json({ message: "Problem entry deleted" });
});

export default router;
