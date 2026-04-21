import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    altMobile: { type: String },
    status: { type: String, default: "Active" },
    image: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);
