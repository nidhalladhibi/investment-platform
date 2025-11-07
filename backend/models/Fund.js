import mongoose from "mongoose";

const fundSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  riskLevel: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  performance: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

const Fund = mongoose.model("Fund", fundSchema);
export default Fund;
