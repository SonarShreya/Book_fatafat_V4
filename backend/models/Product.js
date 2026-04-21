

import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    cost: { type: Number, required: true },
    status: { type: String, default: "Active" },
    qr: String,
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
