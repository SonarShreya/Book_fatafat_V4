

import express from "express";
import Category from "../models/Category.js";

const router = express.Router();

// ================= CREATE =================
router.post("/", async (req, res) => {
  try {
    const { vendorId, name, desc, status } = req.body;

    const category = new Category({
      vendorId,
      name,
      desc,
      status,
    });

    await category.save();
    res.status(201).json({ message: "Category created", category });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= GET ALL =================
router.get("/", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const categories = await Category.find({ vendorId }).sort({ createdAt: -1 });

    res.status(200).json(categories);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= UPDATE =================
router.put("/:id", async (req, res) => {
  try {
    const updated = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({ message: "Category updated", updated });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Category deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
