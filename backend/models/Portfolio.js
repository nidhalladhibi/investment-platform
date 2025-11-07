import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  investments: [
    {
      fund: { type: mongoose.Schema.Types.ObjectId, ref: "Fund" },
      amount: { type: Number, required: true },
      date: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

const Portfolio = mongoose.model("Portfolio", portfolioSchema);
export default Portfolio;
