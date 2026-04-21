

import express from "express";
import mongoose from "mongoose";
import Request from "../models/Request.js";
import Vendor from "../models/Vendor.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import CustomerLogin from "../models/customerLogin.js";

const router = express.Router();



router.post("/send-request", async (req, res) => {
  try {
    const { type, itemId, customerId } = req.body;

    console.log("REQ BODY:", req.body);

    // ✅ GET CUSTOMER
    const customer = await CustomerLogin.findById(customerId);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    let requestData = {
      type,
      itemId,
      customerId,

      // ✅ SAVE FULL CUSTOMER DETAILS
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      zipCode: customer.zipCode,
    };

    // ✅ GET ITEM DETAILS
    if (type === "vendor") {
      const vendor = await Vendor.findById(itemId);
      requestData.vendorName = vendor.companyName;
    }

    if (type === "product") {
      const product = await Product.findById(itemId);
      requestData.productName = product.name;
      requestData.price = product.price;
    }

    if (type === "category") {
      const category = await Category.findById(itemId);
      requestData.categoryName = category.name;
    }

    // ✅ SAVE REQUEST
    const newRequest = new Request(requestData);
    await newRequest.save();

    res.json({ message: "Request Sent Successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
});
router.get("/all", async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });

    console.log("ALL REQUESTS:", requests); // ✅ debug

    res.json(requests);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
// DELETE REQUEST

export default router;