import mongoose from "mongoose";

const itemSchema = mongoose.Schema({
  id: String,
  name: String,
  qty: Number,
  price: Number,
  total: Number,
});

const quotationSchema = mongoose.Schema(
  {
    customerName: { type: String, required: true },
    items: [itemSchema],
    subTotal: Number,
    discount: Number,
    grandTotal: Number,
    paidAmount: Number,
    pendingAmount: Number,
    status: String,
    validDate: Date,
  },
  { timestamps: true }
);

const Quotation = mongoose.model("Quotation", quotationSchema);

export default Quotation;
