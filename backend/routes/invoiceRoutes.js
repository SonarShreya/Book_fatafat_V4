import express from "express";
import Invoice from "../models/Invoice.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body);

    // 🔥 Generate invoice code automatically
    const count = await Invoice.countDocuments();
    const invoiceCode = `INV-${1000 + count + 1}`;

    const invoice = new Invoice({
      ...req.body,
      invoiceCode,
    });

    const savedInvoice = await invoice.save();

    res.status(201).json(savedInvoice);
  } catch (error) {
    console.error("Invoice Save Error:", error);
    res.status(500).json({
      message: "Failed to save invoice",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (error) {
    console.error("Fetch Invoice Error:", error);
    res.status(500).json({ message: "Failed to fetch invoices" });
  }
});

export default router;