

import express from "express";
import Quotation from "../models/Quotation.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const quotation = new Quotation(req.body);
    const saved = await quotation.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await Quotation.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Fetch Error" });
  }
});

export default router;
