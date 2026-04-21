// // import express from "express";
// // import bcrypt from "bcryptjs";
// // import Vendor from "../models/Vendor.js";

// // const router = express.Router();

// // // ✅ change route to /login (clean & simple)
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const vendor = await Vendor.findOne({
// //       $or: [
// //         { email: email },
// //         { phone: email },
// //         { vendorId: email },
// //       ],
// //     });

// //     if (!vendor) {
// //       return res.status(400).json({ message: "Vendor not found" });
// //     }

// //     const isMatch = await bcrypt.compare(password, vendor.password);

// //     if (!isMatch) {
// //       return res.status(400).json({ message: "Invalid password" });
// //     }

// //     res.status(200).json({
// //       message: "Login successful",
// //       vendorId: vendor.vendorId,
// //       vendorName: vendor.name,
// //       vendorEmail: vendor.email,
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // router.post("/vendor-login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const vendor = await Vendor.findOne({ email });

// //     if (!vendor) {
// //       return res.status(400).json({ message: "Vendor not found" });
// //     }

// //     const isMatch = await bcrypt.compare(password, vendor.password);

// //     if (!isMatch) {
// //       return res.status(400).json({ message: "Invalid password" });
// //     }

// //     res.json({
// //       vendorId: vendor.vendorId,
// //       name: vendor.name,
// //     });

// //   } catch (error) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // export default router;


// import express from "express";
// import bcrypt from "bcryptjs";
// import Vendor from "../models/Vendor.js";

// const router = express.Router();

// // ✅ SINGLE LOGIN ROUTE (clean)
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Find by email / phone / vendorId
//     const vendor = await Vendor.findOne({
//       $or: [
//         { email: email },
//         { phone: email },
//         { vendorId: email },
//       ],
//     });

//     if (!vendor) {
//       return res.status(400).json({
//         success: false,
//         message: "Vendor not found",
//       });
//     }

//     // Check password
//     const isMatch = await bcrypt.compare(password, vendor.password);

//     if (!isMatch) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid password",
//       });
//     }

//     // ✅ SUCCESS RESPONSE (consistent)
//     res.status(200).json({
//       success: true,
//       message: "Login successful",
//       vendorId: vendor.vendorId,
//       name: vendor.name,
//       email: vendor.email,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// export default router;

















import express from "express";
import bcrypt from "bcryptjs";

import Vendor from "../models/Vendor.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Invoice from "../models/Invoice.js";
import Customer from "../models/Customer.js";
import Request from "../models/Request.js";

const router = express.Router();


// ================= REGISTRATION =================
router.post("/registration", async (req, res) => {
  try {
    const {
      companyName,
      businessCategory,
      ownerName,
      phone,
      email,
      address,
      zipCode,
      password
    } = req.body;

    // ✅ check existing vendor (case-insensitive)
    const existingVendor = await Vendor.findOne({
      email: email.toLowerCase()
    });

    if (existingVendor) {
      return res.status(400).json({
        message: "Vendor already registered"
      });
    }

    // ✅ hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ save vendor
    const newVendor = new Vendor({
      companyName,
      businessCategory,
      ownerName,
      phone,
      email: email.toLowerCase(), // ✅ fix
      address,
      zipCode,
      password: hashedPassword
    });

    await newVendor.save();

    res.status(201).json({
      success: true,
      message: "Registration successful"
    });

  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({
      message: "Server error"
    });
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const input = email.trim();

    // ✅ FIXED SEARCH
    const vendor = await Vendor.findOne({
      $or: [
        { email: input.toLowerCase() }, // email login
        { phone: input } // phone login
      ]
    });

    console.log("LOGIN INPUT:", input);
    console.log("FOUND VENDOR:", vendor);

    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found"
      });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    res.status(200).json({
      success: true,
      vendorId: vendor._id,
      name: vendor.ownerName,
      email: vendor.email
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({
      message: "Server error"
    });
  }
});


// ================= DELETE VENDOR =================
router.delete("/:id", async (req, res) => {
  try {
    const deletedVendor = await Vendor.findByIdAndDelete(req.params.id);

    if (!deletedVendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    res.status(200).json({
      success: true,
      message: "Vendor deleted successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// ================= GET ALL VENDORS =================
router.get("/", async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: vendors,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// ================= DASHBOARD =================
router.get("/dashboard", async (req, res) => {
  try {

    const categories = await Category.countDocuments();
    const products = await Product.countDocuments();
    const customers = await Customer.countDocuments();
    const requests = await Request.countDocuments();

    const totalInvoices = await Invoice.countDocuments();
    const paidInvoices = await Invoice.countDocuments({ status: "paid" });
    const pendingInvoices = await Invoice.countDocuments({ status: "pending" });
    const partialInvoices = await Invoice.countDocuments({ status: "partial" });

    res.json({
      categories,
      products,
      customers,
      requests,
      totalInvoices,
      paidInvoices,
      pendingInvoices,
      partialInvoices,
      pendingOrders: pendingInvoices
    });

  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: "Dashboard error" });
  }
});

export default router;