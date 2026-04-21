// // // import express from "express";
// // // import jwt from "jsonwebtoken";
// // // import Invoice from "../models/Invoice.js";

// // // const router = express.Router();
// // // router.get("/dashboard", async (req, res) => {
// // //   try {
// // //     const token = req.headers.authorization?.split(" ")[1];

// // //     if (!token) {
// // //       return res.status(401).json({ success: false });
// // //     }

// // //     const decoded = jwt.verify(token, "bookfatafat_secret_key");

// // //     // ✅ MATCH FIELD NAME (IMPORTANT)
// // //     const invoices = await Invoice.find({
// // //       name: decoded.name
// // //     });

// // //     // ===== CALCULATIONS =====

// // //     const totalInvoices = invoices.length;

// // //     const paidInvoices = invoices.filter(
// // //       (i) => i.status === "Paid"
// // //     ).length;

// // //     const pendingInvoices = invoices.filter(
// // //       (i) => i.status !== "Paid"
// // //     ).length;

// // //     const totalAmount = invoices.reduce(
// // //       (sum, i) => sum + Number(i.grandTotal || 0),
// // //       0
// // //     );

// // //     const paidAmount = invoices.reduce(
// // //       (sum, i) => sum + Number(i.paidAmount || 0),
// // //       0
// // //     );

// // //     const discountAmount = invoices.reduce(
// // //       (sum, i) =>
// // //         sum + ((i.subTotal || 0) * (i.discount || 0)) / 100,
// // //       0
// // //     );

// // //     const pendingAmount = invoices.reduce(
// // //       (sum, i) => sum + Number(i.pendingAmount || 0),
// // //       0
// // //     );

// // //     // ✅ CREDIT SCORE (BETTER LOGIC)
// // //     let creditScore = 0;
// // //     if (totalAmount > 0) {
// // //       creditScore = Math.round((paidAmount / totalAmount) * 100);
// // //     }

// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         totalInvoices,
// // //         paidInvoices,
// // //         pendingInvoices,
// // //         totalAmount,
// // //         paidAmount,
// // //         discountAmount,
// // //         pendingAmount,
// // //         creditScore,
// // //         invoices
// // //       }
// // //     });

// // //   } catch (error) {
// // //     res.status(500).json({ success: false });
// // //   }
// // // });
// // // // router.get("/dashboard", async (req, res) => {
// // // //   try {
// // // //     const token = req.headers.authorization?.split(" ")[1];

// // // //     if (!token) {
// // // //       return res.status(401).json({ success: false, message: "No token" });
// // // //     }

// // // //     const decoded = jwt.verify(token, "bookfatafat_secret_key");

// // // //     // 🔥 MATCH USING NAME
// // // //     const invoices = await Invoice.find({
// // // //       customerName: decoded.name
// // // //     });

// // // //     // ===== Calculations =====

// // // //     const totalInvoices = invoices.length;

// // // //     const paidInvoices = invoices.filter(
// // // //       (i) => Number(i.pendingAmount) === 0
// // // //     ).length;

// // // //     const pendingInvoices = invoices.filter(
// // // //       (i) => Number(i.pendingAmount) > 0
// // // //     ).length;

// // // //     const totalAmount = invoices.reduce(
// // // //       (sum, i) => sum + Number(i.totalAmount || 0),
// // // //       0
// // // //     );

// // // //     const paidAmount = invoices.reduce(
// // // //       (sum, i) => sum + Number(i.paidAmount || 0),
// // // //       0
// // // //     );

// // // //     const discountAmount = invoices.reduce(
// // // //       (sum, i) => sum + Number(i.discountAmount || 0),
// // // //       0
// // // //     );

// // // //     const pendingAmount = invoices.reduce(
// // // //       (sum, i) => sum + Number(i.pendingAmount || 0),
// // // //       0
// // // //     );

// // // //     // ===== Credit Score =====
// // // //     let creditScore = 100;

// // // //     if (pendingInvoices > 0) {
// // // //       creditScore -= pendingInvoices * 5;
// // // //     }

// // // //     if (creditScore < 0) creditScore = 0;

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
// // // //         invoices
// // // //       }
// // // //     });

// // // //   } catch (error) {
// // // //     console.error(error);
// // // //     res.status(500).json({ success: false, message: "Server Error" });
// // // //   }
// // // // });

// // // export default router;


















// // // //












// // // // import express from "express";
// // // // import jwt from "jsonwebtoken";
// // // // import Invoice from "../models/Invoice.js";

// // // // const router = express.Router();

// // // // router.get("/dashboard", async (req, res) => {
// // // //   try {
// // // //     const authHeader = req.headers.authorization;

// // // //     if (!authHeader) {
// // // //       return res.status(401).json({
// // // //         success: false,
// // // //         message: "Token missing",
// // // //       });
// // // //     }

// // // //     const token = authHeader.split(" ")[1];

// // // //     const decoded = jwt.verify(
// // // //       token,
// // // //       process.env.JWT_SECRET || "secret_key"
// // // //     );

// // // //     const customerId = decoded.id;

// // // //     const invoices = await Invoice.find({ customerId });

// // // //     let totalAmount = 0;
// // // //     let paidAmount = 0;
// // // //     let discountAmount = 0;
// // // //     let pendingAmount = 0;

// // // //     invoices.forEach((inv) => {
// // // //       totalAmount += inv.grandTotal || 0;
// // // //       paidAmount += inv.paidAmount || 0;
// // // //       discountAmount += inv.discount || 0;
// // // //       pendingAmount += inv.pendingAmount || 0;
// // // //     });

// // // //     const totalInvoices = invoices.length;

// // // //     const paidInvoices = invoices.filter(
// // // //       (i) => i.pendingAmount === 0
// // // //     ).length;

// // // //     const pendingInvoices = invoices.filter(
// // // //       (i) => i.pendingAmount > 0
// // // //     ).length;

// // // //     const creditScore =
// // // //       totalAmount === 0
// // // //         ? 100
// // // //         : Math.round((paidAmount / totalAmount) * 100);

// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         creditScore,
// // // //         totalInvoices,
// // // //         paidInvoices,
// // // //         pendingInvoices,
// // // //         totalAmount,
// // // //         paidAmount,
// // // //         discountAmount,
// // // //         pendingAmount,
// // // //         invoices,
// // // //       },
// // // //     });
// // // //   } catch (error) {
// // // //     console.log("Dashboard Error:", error);

// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: "Dashboard error",
// // // //     });
// // // //   }
// // // // });

// // // // export default router;











// // import express from "express";
// // import Invoice from "../models/Invoice.js";

// // const router = express.Router();

// // router.get("/dashboard/:customerId", async (req, res) => {
// //   try {
// //     const { customerId } = req.params;

// //     const invoices = await Invoice.find({ customerId });

// //     let totalInvoices = invoices.length;
// //     let paidInvoices = 0;
// //     let pendingInvoices = 0;

// //     let totalAmount = 0;
// //     let paidAmount = 0;
// //     let pendingAmount = 0;

// //     invoices.forEach((inv) => {
// //       totalAmount += inv.grandTotal || 0;
// //       paidAmount += inv.paidAmount || 0;
// //       pendingAmount += inv.pendingAmount || 0;

// //       if (inv.status === "Paid") paidInvoices++;
// //       else pendingInvoices++;
// //     });

// //     const creditScore = Math.min(
// //       100,
// //       totalAmount ? (paidAmount / totalAmount) * 100 : 0
// //     );

// //     res.json({
// //       success: true,
// //       data: {
// //         totalInvoices,
// //         paidInvoices,
// //         pendingInvoices,
// //         totalAmount,
// //         paidAmount,
// //         pendingAmount,
// //         discountAmount: 0,
// //         creditScore,
// //         invoices,
// //       },
// //     });
// //   } catch (error) {
// //     console.error("Dashboard Error:", error);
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
//       return res.status(401).json({ success: false, message: "No token" });
//     }

//     const decoded = jwt.verify(token, "bookfatafat_secret_key");

//     // ✅ Fetch invoices by customer name
//     const invoices = await Invoice.find({
//       name: decoded.name,
//     }).sort({ createdAt: -1 });

//     // ===== COUNTS =====
//     const totalInvoices = invoices.length;

//     const paidInvoices = invoices.filter(
//       (i) => i.status === "Paid"
//     ).length;

//     const pendingInvoices = invoices.filter(
//       (i) => i.status !== "Paid"
//     ).length;

//     // ===== AMOUNTS =====
//     let totalAmount = 0;
//     let paidAmount = 0;
//     let discountAmount = 0;
//     let pendingAmount = 0;

//     invoices.forEach((inv) => {
//       totalAmount += inv.grandTotal || 0;
//       paidAmount += inv.paidAmount || 0;
//       discountAmount += inv.discount || 0;
//       pendingAmount += inv.pendingAmount || 0;
//     });

//     // ✅ CREDIT SCORE
//     const creditScore =
//       totalAmount > 0
//         ? Math.min(100, (paidAmount / totalAmount) * 100)
//         : 0;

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

//         creditScore,
//         invoices,
//       },
//     });
//   } catch (error) {
//     console.error("Dashboard Error:", error);
//     res.status(500).json({ success: false });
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
      return res.status(401).json({ success: false, message: "No token" });
    }

    let decoded;

    try {
      decoded = jwt.verify(token, "bookfatafat_secret_key");
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    const invoices = await Invoice.find({
      name: decoded.name,
    }).sort({ createdAt: -1 });

    let totalInvoices = invoices.length;
    let paidInvoices = 0;
    let pendingInvoices = 0;

    let totalAmount = 0;
    let paidAmount = 0;
    let discountAmount = 0;
    let pendingAmount = 0;

    invoices.forEach((inv) => {
      totalAmount += inv.grandTotal || 0;
      paidAmount += inv.paidAmount || 0;
      discountAmount += inv.discount || 0;
      pendingAmount += inv.pendingAmount || 0;

      if (inv.status === "Paid") paidInvoices++;
      else pendingInvoices++;
    });

    const creditScore =
      totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0;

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
        creditScore,
        invoices,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

export default router;