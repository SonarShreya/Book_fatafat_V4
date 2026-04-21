// // // // // // import express from "express";
// // // // // // import Customer from "../models/Customer.js";
// // // // // // import Invoice from "../models/Invoice.js";

// // // // // // const router = express.Router();

// // // // // // router.get("/dashboard/:customerId", async (req, res) => {
// // // // // //   try {
// // // // // //     const { customerId } = req.params;

// // // // // //     // Fetch customer details
// // // // // //     const customer = await Customer.findById(customerId);
// // // // // //     if (!customer) {
// // // // // //       return res.status(404).json({ message: "Customer not found" });
// // // // // //     }

// // // // // //     // Fetch invoices
// // // // // //     const invoices = await Invoice.find({ customerId });

// // // // // //     // Dashboard numbers
// // // // // //     const totalInvoices = invoices.length;
// // // // // //     const paidInvoices = invoices.filter(i => i.pendingAmount === 0).length;
// // // // // //     const pendingInvoices = totalInvoices - paidInvoices;

// // // // // //     const totalAmount = invoices.reduce((sum, i) => sum + i.totalAmount, 0);
// // // // // //     const paidAmount = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
// // // // // //     const discountAmount = invoices.reduce((sum, i) => sum + i.discountAmount, 0);
// // // // // //     const pendingAmount = invoices.reduce((sum, i) => sum + i.pendingAmount, 0);

// // // // // //     // Fake credit score (you can modify logic)
// // // // // //     const creditScore = 93.44;

// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       customer: {
// // // // // //         name: customer.name,
// // // // // //         email: customer.email,
// // // // // //         phone: customer.phone,
// // // // // //       },

// // // // // //       stats: {
// // // // // //         totalInvoices,
// // // // // //         paidInvoices,
// // // // // //         pendingInvoices,
// // // // // //         totalAmount,
// // // // // //         paidAmount,
// // // // // //         discountAmount,
// // // // // //         pendingAmount,
// // // // // //         creditScore
// // // // // //       },

// // // // // //       invoiceList: invoices
// // // // // //     });

// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ message: "Server error", error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // export default router;

























// // // // // import express from "express";
// // // // // import Customer from "../models/Customer.js";
// // // // // import Invoice from "../models/Invoice.js";

// // // // // const router = express.Router();

// // // // // router.get("/dashboard/:customerId", async (req, res) => {
// // // // //   try {
// // // // //     const { customerId } = req.params;

// // // // //     const customer = await Customer.findById(customerId);

// // // // //     if (!customer) {
// // // // //       return res.status(404).json({ message: "Customer not found" });
// // // // //     }

// // // // //     const invoices = await Invoice.find({ customerId });

// // // // //     const totalInvoices = invoices.length;
// // // // //     const paidInvoices = invoices.filter(i => i.pendingAmount === 0).length;
// // // // //     const pendingInvoices = totalInvoices - paidInvoices;

// // // // //     const totalAmount = invoices.reduce(
// // // // //       (sum, i) => sum + (i.grandTotal || 0),
// // // // //       0
// // // // //     );

// // // // //     const paidAmount = invoices.reduce(
// // // // //       (sum, i) => sum + (i.paidAmount || 0),
// // // // //       0
// // // // //     );

// // // // //     const discountAmount = invoices.reduce(
// // // // //       (sum, i) => sum + (i.discount || 0),
// // // // //       0
// // // // //     );

// // // // //     const pendingAmount = invoices.reduce(
// // // // //       (sum, i) => sum + (i.pendingAmount || 0),
// // // // //       0
// // // // //     );

// // // // //     const creditScore = 93.44;

// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         totalInvoices,
// // // // //         paidInvoices,
// // // // //         pendingInvoices,
// // // // //         totalAmount,
// // // // //         paidAmount,
// // // // //         discountAmount,
// // // // //         pendingAmount,
// // // // //         creditScore,
// // // // //         invoices
// // // // //       }
// // // // //     });

// // // // //   } catch (err) {
// // // // //     res.status(500).json({
// // // // //       message: "Server error",
// // // // //       error: err.message
// // // // //     });
// // // // //   }
// // // // // });

// // // // // export default router;














// // // // import express from "express";
// // // // import Customer from "../models/Customer.js";
// // // // import Invoice from "../models/Invoice.js";

// // // // const router = express.Router();

// // // // router.get("/dashboard/:customerId", async (req, res) => {
// // // //   try {

// // // //     const { customerId } = req.params;

// // // //     const customer = await Customer.findById(customerId);

// // // //     if (!customer) {
// // // //       return res.status(404).json({ message: "Customer not found" });
// // // //     }

// // // //     const invoices = await Invoice.find({ customerId })
// // // //       .sort({ createdAt: -1 });

// // // //     const totalInvoices = invoices.length;

// // // //     const paidInvoices = invoices.filter(
// // // //       (i) => i.pendingAmount === 0
// // // //     ).length;

// // // //     const pendingInvoices = totalInvoices - paidInvoices;

// // // //     const totalAmount = invoices.reduce(
// // // //       (sum, i) => sum + (i.grandTotal || 0),
// // // //       0
// // // //     );

// // // //     const paidAmount = invoices.reduce(
// // // //       (sum, i) => sum + (i.paidAmount || 0),
// // // //       0
// // // //     );

// // // //     const discountAmount = invoices.reduce(
// // // //       (sum, i) => sum + (i.discount || 0),
// // // //       0
// // // //     );

// // // //     const pendingAmount = invoices.reduce(
// // // //       (sum, i) => sum + (i.pendingAmount || 0),
// // // //       0
// // // //     );

// // // //     const creditScore = 93.44;

// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         totalInvoices,
// // // //         paidInvoices,
// // // //         pendingInvoices,
// // // //         totalAmount,
// // // //         paidAmount,
// // // //         discountAmount,
// // // //         pendingAmount,
// // // //         creditScore,
// // // //         invoices,
// // // //       },
// // // //     });

// // // //   } catch (err) {
// // // //     res.status(500).json({
// // // //       message: "Server error",
// // // //       error: err.message,
// // // //     });
// // // //   }
// // // // });

// // // // export default router;













// // // // routes/customerRoutes.js
// // // import express from "express";
// // // import jwt from "jsonwebtoken";
// // // import Invoice from "../models/Invoice.js";

// // // const router = express.Router();

// // // router.get("/dashboard", async (req, res) => {
// // //   try {
// // //     const token = req.headers.authorization?.split(" ")[1];

// // //     if (!token) {
// // //       return res.status(401).json({
// // //         success: false,
// // //         message: "No token",
// // //       });
// // //     }

// // //     const decoded = jwt.verify(token, "bookfatafat_secret_key");

// // //     // ✅ IMPORTANT: match same field name as invoice page
// // //     const invoices = await Invoice.find({
// // //       name: decoded.name,
// // //     }).sort({ createdAt: -1 });

// // //     // ✅ BASIC COUNTS ONLY
// // //     const totalInvoices = invoices.length;

// // //     const paidInvoices = invoices.filter(
// // //       (i) => i.status === "Paid"
// // //     ).length;

// // //     const pendingInvoices = invoices.filter(
// // //       (i) => i.status !== "Paid"
// // //     ).length;

// // //     // ❌ DO NOT RE-CALCULATE AMOUNTS
// // //     // (we will use raw invoice data in frontend)

// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         totalInvoices,
// // //         paidInvoices,
// // //         pendingInvoices,
// // //         invoices, // ✅ FULL RAW DATA
// // //       },
// // //     });

// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: "Server Error",
// // //     });
// // //   }
// // // });

// // // export default router;
























// // import express from "express";
// // import jwt from "jsonwebtoken";
// // import Invoice from "../models/Invoice.js";

// // const router = express.Router();

// // router.get("/dashboard", async (req, res) => {
// //   try {
// //     const token = req.headers.authorization?.split(" ")[1];

// //     if (!token) {
// //       return res.status(401).json({ success: false });
// //     }

// //     const decoded = jwt.verify(token, "bookfatafat_secret_key");

// //     const invoices = await Invoice.find({
// //       name: decoded.name,
// //     }).sort({ createdAt: -1 });

// //     // ================= COUNTS =================
// //     const totalInvoices = invoices.length;

// //     const paidInvoices = invoices.filter(
// //       (i) => i.status === "Paid"
// //     ).length;

// //     const pendingInvoices = invoices.filter(
// //       (i) => i.status !== "Paid"
// //     ).length;

// //     // ================= AMOUNTS =================
// //     let totalAmount = 0;
// //     let paidAmount = 0;
// //     let discountAmount = 0;
// //     let pendingAmount = 0;

// //     invoices.forEach((inv) => {
// //       totalAmount += inv.grandTotal || 0;
// //       paidAmount += inv.paidAmount || 0;
// //       discountAmount += inv.discount || 0;
// //       pendingAmount += inv.pendingAmount || 0;
// //     });

// //     res.json({
// //       success: true,
// //       data: {
// //         totalInvoices,
// //         paidInvoices,
// //         pendingInvoices,

// //         totalAmount,
// //         paidAmount,
// //         discountAmount,
// //         pendingAmount,

// //         invoices,
// //       },
// //     });

// //   } catch (error) {
// //     res.status(500).json({ success: false });
// //   }
// // });
// // export default router;












// import express from "express";
// import jwt from "jsonwebtoken";
// import Invoice from "../models/Invoice.js";

// const router = express.Router();

// router.get("/dashboard", async (req, res) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "No token",
//       });
//     }

//     const decoded = jwt.verify(token, "bookfatafat_secret_key");

//     console.log("LOGIN USER:", decoded);

//     // ✅ IMPORTANT FIX: use ALL invoices first
//     const allInvoices = await Invoice.find();

//     // ✅ FILTER BY CUSTOMER NAME (SAFE MATCH)
//     const invoices = allInvoices.filter((inv) =>
//       inv.name?.toLowerCase() === decoded.name?.toLowerCase()
//     );

//     // ================= CALCULATION =================
//     let totalInvoices = invoices.length;
//     let paidInvoices = 0;
//     let pendingInvoices = 0;

//     let totalAmount = 0;
//     let paidAmount = 0;
//     let discountAmount = 0;
//     let pendingAmount = 0;

//     invoices.forEach((inv) => {
//       totalAmount += Number(inv.grandTotal) || 0;
//       paidAmount += Number(inv.paidAmount) || 0;
//       discountAmount += Number(inv.discount) || 0;
//       pendingAmount += Number(inv.pendingAmount) || 0;

//       if ((inv.status || "").toLowerCase() === "paid") {
//         paidInvoices++;
//       } else {
//         pendingInvoices++;
//       }
//     });

//     // ================= CREDIT SCORE =================
//     let creditScore =
//       totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0;

//     creditScore = Math.min(100, Math.max(0, creditScore));

//     // ================= RESPONSE =================
//     res.json({
//       success: true,
//       data: {
//         totalInvoices,
//         paidInvoices,
//         pendingInvoices,
//         totalAmount,
//         paidAmount,
//         discountAmount,
//         pendingAmount,
//         creditScore: creditScore.toFixed(2),
//         invoices,
//       },
//     });

//   } catch (error) {
//     console.error("Dashboard Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// });

// export default router;














import express from "express";
import jwt from "jsonwebtoken";
import Invoice from "../models/Invoice.js";

const router = express.Router();

router.get("/dashboard", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const decoded = jwt.verify(token, "bookfatafat_secret_key");

    // ✅ FIX: safer filtering (case-insensitive)
    const invoices = await Invoice.find({
      name: { $regex: decoded.name, $options: "i" }
    }).sort({ createdAt: -1 });

    let totalInvoices = invoices.length;
    let paidInvoices = 0;
    let pendingInvoices = 0;

    let totalAmount = 0;
    let paidAmount = 0;
    let discountAmount = 0;
    let pendingAmount = 0;

    invoices.forEach((inv) => {
      const grandTotal = Number(inv.grandTotal) || 0;
      const paid = Number(inv.paidAmount) || 0;
      const discount = Number(inv.discount) || 0;
      const pending = Number(inv.pendingAmount) || 0;

      totalAmount += grandTotal;
      paidAmount += paid;
      discountAmount += discount;
      pendingAmount += pending;

      if ((inv.status || "").toLowerCase() === "paid") {
        paidInvoices++;
      } else {
        pendingInvoices++;
      }
    });

    let creditScore = totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0;
    creditScore = Math.min(100, Math.max(0, creditScore));

    res.json({
      success: true,
      data: {
        totalInvoices,
        paidInvoices,
        pendingInvoices,
        totalAmount,
        paidAmount,
        discountAmount,
        pendingAmount,
        creditScore: creditScore.toFixed(2),
        invoices,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;