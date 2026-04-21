
// // // import express from "express";
// // // import bcrypt from "bcryptjs";
// // // import jwt from "jsonwebtoken";
// // // import Vendor from "../models/Vendor.js";

// // // import Category from "../models/Category.js";
// // // import Product from "../models/Product.js";
// // // import Invoice from "../models/Invoice.js";

// // // const router = express.Router();
// // // router.get("/dashboard", async (req, res) => {
// // //   const categories = await Category.countDocuments();
// // //   const products = await Product.countDocuments();
// // //   const totalInvoices = await Invoice.countDocuments();
// // //   const paidInvoices = await Invoice.countDocuments({ status: "Paid" });
// // //   const pendingInvoices = await Invoice.countDocuments({ status: "Pending" });

// // //   res.json({
// // //     categories,
// // //     products,
// // //     totalInvoices,
// // //     paidInvoices,
// // //     pendingInvoices,
// // //     pendingOrders: pendingInvoices,
// // //   });
// // // });
// // // // ------------------ VENDOR REGISTRATION ------------------
// // // router.post("/registration", async (req, res) => {
// // //   try {
// // //     const {
// // //       companyName,
// // //       businessCategory,
// // //       ownerName,
// // //       phone,
// // //       email,
// // //       address,
// // //       zipCode,
// // //       password,
// // //       confirmPassword
// // //     } = req.body;

// // //     if (!companyName || !businessCategory || !ownerName ||
// // //         !phone || !email || !address || !zipCode || !password || !confirmPassword) {
// // //       return res.status(400).json({ message: "All fields are required" });
// // //     }

// // //     if (password !== confirmPassword) {
// // //       return res.status(400).json({ message: "Passwords do not match" });
// // //     }

// // //     const emailExists = await Vendor.findOne({ email });
// // //     if (emailExists) return res.status(400).json({ message: "Email already registered" });

// // //     const phoneExists = await Vendor.findOne({ phone });
// // //     if (phoneExists) return res.status(400).json({ message: "Mobile number already registered" });

// // //     const hashedPassword = await bcrypt.hash(password, 10);

// // //     const newVendor = new Vendor({
// // //       companyName,
// // //       businessCategory,
// // //       ownerName,
// // //       phone,
// // //       email,
// // //       address,
// // //       zipCode,
// // //       password: hashedPassword
// // //     });

// // //     await newVendor.save();

// // //     res.status(201).json({ message: "Vendor registered successfully!" });

// // //   } catch (err) {
// // //     console.error("Vendor Registration Error:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // vendor list 
// // // // Get all vendors
// // // router.get("/vendors", async (req, res) => {
// // //   try {
// // //     const vendors = await Vendor.find();
// // //     res.status(200).json(vendors);
// // //   } catch (err) {
// // //     console.error("Error fetching vendors:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // Get vendor by ID
// // // router.get("/vendors/:id", async (req, res) => {
// // //   try {
// // //     const vendor = await Vendor.findById(req.params.id);
// // //     if (!vendor) {
// // //       return res.status(404).json({ message: "Vendor not found" });
// // //     }
// // //     res.status(200).json(vendor);
// // //   } catch (err) {
// // //     console.error("Error fetching vendor by ID:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // ------------------ VENDOR LOGIN ------------------
// // // router.post("/login", async (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;

// // //     const vendor = await Vendor.findOne({ email });
// // //     if (!vendor) {
// // //       return res.status(400).json({ message: "Email not registered" });
// // //     }

// // //     const validPassword = await bcrypt.compare(password, vendor.password);
// // //     if (!validPassword) {
// // //       return res.status(400).json({ message: "Incorrect password" });
// // //     }

// // //     const token = jwt.sign(
// // //       { vendorId: vendor._id },
// // //       "VENDOR_SECRET_KEY",
// // //       { expiresIn: "7d" }
// // //     );

// // //     res.json({
// // //       message: "Login successful",
// // //       token,
// // //       vendor: {
// // //         id: vendor._id,
// // //         companyName: vendor.companyName,
// // //         ownerName: vendor.ownerName,
// // //         email: vendor.email,
// // //         phone: vendor.phone,
// // //       }
// // //     });

// // //   } catch (err) {
// // //     console.error("Vendor Login Error:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // export default router;


















// // import express from "express";
// // import bcrypt from "bcryptjs";
// // import Vendor from "../models/Vendor.js";

// // const router = express.Router();

// // router.post("/login", async (req, res) => {

// //   try {

// //     const { email, password } = req.body;

// //     const vendor = await Vendor.findOne({
// //       $or: [
// //         { email: email },
// //         { phone: email },
// //         { vendorId: email }
// //       ]
// //     });

// //     if (!vendor) {
// //       return res.status(404).json({
// //         message: "Vendor not found"
// //       });
// //     }

// //     const isMatch = await bcrypt.compare(password, vendor.password);

// //     if (!isMatch) {
// //       return res.status(401).json({
// //         message: "Invalid password"
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       vendorId: vendor.vendorId,
// //       name: vendor.name,
// //       email: vendor.email
// //     });

// //   } catch (error) {

// //     console.log(error);

// //     res.status(500).json({
// //       message: "Server error"
// //     });

// //   }

// // });
// // router.delete("/:id", async (req, res) => {
// //   try {
// //     const deletedVendor = await Vendor.findByIdAndDelete(req.params.id);

// //     if (!deletedVendor) {
// //       return res.status(404).json({ message: "Vendor not found" });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       message: "Vendor deleted successfully",
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Server error",
// //     });
// //   }
// // });
// // // ✅ GET ALL VENDORS
// // router.get("/", async (req, res) => {
// //   try {
// //     const vendors = await Vendor.find().sort({ createdAt: -1 });

// //     res.status(200).json({
// //       success: true,
// //       data: vendors,
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Server error",
// //     });
// //   }
// // });
// // router.get("/dashboard", async (req, res) => {
// //   try {

// //     const categories = await Category.countDocuments();
// //     const products = await Product.countDocuments();
// //     const customers = await Customer.countDocuments();
// //     const requests = await Request.countDocuments();

// //     const totalInvoices = await Invoice.countDocuments();
// //     const paidInvoices = await Invoice.countDocuments({ status: "paid" });
// //     const pendingInvoices = await Invoice.countDocuments({ status: "pending" });
// //     const partialInvoices = await Invoice.countDocuments({ status: "partial" });

// //     res.json({
// //       categories,
// //       products,
// //       customers,
// //       requests,
// //       totalInvoices,
// //       paidInvoices,
// //       pendingInvoices,
// //       partialInvoices,
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Dashboard error" });
// //   }
// // });
// // export default router;





















// import express from "express";
// import bcrypt from "bcryptjs";

// import Vendor from "../models/Vendor.js";
// import Category from "../models/Category.js";
// import Product from "../models/Product.js";
// import Invoice from "../models/Invoice.js";
// import Customer from "../models/Customer.js";
// import Request from "../models/Request.js";

// const router = express.Router();


// // ================= LOGIN =================
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const vendor = await Vendor.findOne({
//       $or: [
//         { email: email },
//         { phone: email },
//         { vendorId: email }
//       ]
//     });

//     if (!vendor) {
//       return res.status(404).json({
//         message: "Vendor not found"
//       });
//     }

//     const isMatch = await bcrypt.compare(password, vendor.password);

//     if (!isMatch) {
//       return res.status(401).json({
//         message: "Invalid password"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       vendorId: vendor._id, // ✅ FIXED
//       name: vendor.ownerName, // ✅ FIXED
//       email: vendor.email
//     });

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       message: "Server error"
//     });
//   }
// });


// // ================= DELETE VENDOR =================
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedVendor = await Vendor.findByIdAndDelete(req.params.id);

//     if (!deletedVendor) {
//       return res.status(404).json({ message: "Vendor not found" });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Vendor deleted successfully",
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });


// // ================= GET ALL VENDORS =================
// router.get("/", async (req, res) => {
//   try {
//     const vendors = await Vendor.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: vendors,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });


// // ================= DASHBOARD =================
// router.get("/dashboard", async (req, res) => {
//   try {

//     const categories = await Category.countDocuments();
//     const products = await Product.countDocuments();
//     const customers = await Customer.countDocuments();
//     const requests = await Request.countDocuments();

//     const totalInvoices = await Invoice.countDocuments();
//     const paidInvoices = await Invoice.countDocuments({ status: "paid" });
//     const pendingInvoices = await Invoice.countDocuments({ status: "pending" });
//     const partialInvoices = await Invoice.countDocuments({ status: "partial" });

//     res.json({
//       categories,
//       products,
//       customers,
//       requests,
//       totalInvoices,
//       paidInvoices,
//       pendingInvoices,
//       partialInvoices,
//       pendingOrders: pendingInvoices // ✅ extra field
//     });

//   } catch (error) {
//     console.error("Dashboard Error:", error);
//     res.status(500).json({ message: "Dashboard error" });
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

    // check if vendor exists
    const existingVendor = await Vendor.findOne({ email });

    if (existingVendor) {
      return res.status(400).json({
        message: "Vendor already registered"
      });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // save vendor
    const newVendor = new Vendor({
      companyName,
      businessCategory,
      ownerName,
      phone,
      email,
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


// // ================= LOGIN =================
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const vendor = await Vendor.findOne({
//       $or: [
//         { email: email },
//         { phone: email },
//         { vendorId: email }
//       ]
//     });

//     if (!vendor) {
//       return res.status(404).json({
//         message: "Vendor not found"
//       });
//     }

//     const isMatch = await bcrypt.compare(password, vendor.password);

//     if (!isMatch) {
//       return res.status(401).json({
//         message: "Invalid password"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       vendorId: vendor._id,
//       name: vendor.ownerName,
//       email: vendor.email
//     });

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       message: "Server error"
//     });
//   }
// });

// ================= LOGIN (EMAIL ONLY) =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const cleanEmail = email.trim().toLowerCase();

    const vendor = await Vendor.findOne({ email: cleanEmail });

    console.log("LOGIN EMAIL:", cleanEmail);
    console.log("FOUND VENDOR:", vendor);

    if (!vendor) {
      return res.status(404).json({
        message: "Email not registered"
      });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Wrong password"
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