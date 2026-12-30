import express from "express";
import Patient from "../models/Patient.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json(patients);
  } catch {
    res.status(500).json({ message: "Could not fetch patients" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, age, gender, phone, reason } = req.body;
    if (!name?.trim() || age === "" || age === undefined || !gender || !phone?.trim()) {
      return res.status(400).json({ message: "Name, age, gender and phone are required" });
    }
    const patient = await Patient.create({ name, age: Number(age), gender, phone, reason });
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message || "Invalid patient details" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Patient.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient deleted" });
  } catch {
    res.status(400).json({ message: "Invalid patient ID" });
  }
});

export default router;
