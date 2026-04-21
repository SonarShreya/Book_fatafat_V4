// import express from "express";
// import Customer from "../models/Customer.js";
// import { getAllCustomers } from "../controllers/customerController.js";
// const router = express.Router();
// router.get("/all", getAllCustomers);
// // GET ALL
// router.get("/", async (req, res) => {
//   try {
//     const customers = await Customer.find().sort({ createdAt: -1 });
//     res.json(customers);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


// // CREATE
// router.post("/", async (req, res) => {
//   try {
//     const newCustomer = new Customer(req.body);
//     const savedCustomer = await newCustomer.save();
//     res.status(201).json(savedCustomer);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // UPDATE
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedCustomer = await Customer.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );
//     res.json(updatedCustomer);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // DELETE
// router.delete("/:id", async (req, res) => {
//   try {
//     await Customer.findByIdAndDelete(req.params.id);
//     res.json({ message: "Customer deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });
// // ✅ GET ALL CUSTOMERS (CLEAN)
// router.get("/all", async (req, res) => {
//   try {
//     const customers = await Customer.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: customers,
//     });
//   } catch (error) {
//     console.error("Error fetching customers:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });
// export default router;








import express from "express";
import Customer from "../models/Customer.js";

const router = express.Router();

// ✅ GET ALL CUSTOMERS (ONLY ONE ROUTE)
router.get("/all", async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: customers,
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;