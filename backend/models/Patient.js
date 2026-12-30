import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  age: { type: Number, required: true, min: 0, max: 120 },
  gender: { type: String, required: true, enum: ["Female", "Male", "Other"] },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  reason: { type: String, trim: true, maxlength: 300, default: "" }
}, { timestamps: true });

export default mongoose.model("Patient", patientSchema);
