

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const VendorSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  businessCategory: { type: String, required: true },
  ownerName: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  zipCode: { type: String, required: true },
  password: { type: String, required: true },
  vendorId: { type: String, unique: true },
}, { timestamps: true });

// ✅ Pre-save hook to hash password
VendorSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ✅ Compare password method
VendorSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

const Vendor = mongoose.model("Vendor", VendorSchema);

export default Vendor;
