
// // import customerDashboard from "./routes/customerDashboard.js";
// // import customerLoginRoute from "./routes/customerlogin.js";
// // import express from "express";
// // import mongoose from "mongoose";
// // import cors from "cors";
// // import customerRoutes from "./routes/customerRoutes.js";
// // import productRoutes from "./routes/productRoutes.js";
// // import categoryRoutes from "./routes/categoryRoutes.js";
// // import vendorRoutes from "./routes/vendorRoutes.js";
// // import quotationRoutes from "./routes/quotationRoutes.js"; // ✅ IMPORTANT
// // import invoiceRoutes from "./routes/invoiceRoutes.js"; // ✅ IMPORTANT
// // import customerRegistrationRoute from "./routes/customerregistration.js";
// // import searchRoutes  from "./routes/searchRoutes.js";

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // // MongoDB Connection
// // mongoose
// //   .connect(
// //     "mongodb+srv://Bookfatafat_DB_RK:RSM%23%409834@bkfcluster.po2uzdw.mongodb.net/BookFatafatDB"
// //   )
// //   .then(() => console.log("✅ MongoDB Connected"))
// //   .catch((err) => console.log("❌ MongoDB Error:", err));

// // // Routes
// // app.use("/api/customers", customerRoutes);

// // app.use("/api/products", productRoutes);
// // app.use("/api/categories", categoryRoutes);
// // app.use("/api/vendors", vendorRoutes);
// // app.use("/api/quotations", quotationRoutes);
// // app.use("/api/invoices", invoiceRoutes);
// // app.use("/api/customerRegistration", customerRegistrationRoute);
// // app.use("/api/customer", customerLoginRoute);
// // app.use("/api/customer", customerDashboard);
// // app.use("/api/request", requestRoutes);
// // app.use("/api/search", searchRoutes);


// // app.get("/api/search", async (req, res) => {
// //   const query = req.query.query;

// //   try {
// //     const vendors = await Vendor.find({
// //       name: { $regex: query, $options: "i" },
// //     });

// //     const products = await Product.find({
// //       name: { $regex: query, $options: "i" },
// //     });

// //     const categories = await Category.find({
// //       name: { $regex: query, $options: "i" },
// //     });

// //     res.json({
// //       vendors,
// //       products,
// //       categories,
// //     });
// //   } catch (err) {
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });
// // app.listen(5001, () => {
// //   console.log("🚀 Server running on port 5001");
// // });






// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";

// import customerDashboard from "./routes/customerDashboard.js";
// import customerLoginRoute  from "./routes/customerlogin.js";
// import customerRoutes from "./routes/customerRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import vendorRoutes from "./routes/vendorRoutes.js";
// import quotationRoutes from "./routes/quotationRoutes.js";
// import invoiceRoutes from "./routes/invoiceRoutes.js";
// import customerRegistrationRoute from "./routes/customerregistration.js";
// import searchRoutes from "./routes/searchRoutes.js";
// import requestRoutes from "./routes/requestRoutes.js";
// // import requestRoutes from "./routes/requestRoutes.js";
// // import vendorRequestRoute from "./routes/vendorrequest.js";
// const app = express();

// app.use(cors());
// app.use(express.json());

// /* ================= MONGODB CONNECTION ================= */

// mongoose
//   .connect(
//     "mongodb+srv://Bookfatafat_DB_RK:RSM%23%409834@bkfcluster.po2uzdw.mongodb.net/BookFatafatDB"
//   )
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ MongoDB Error:", err));

// /* ================= ROUTES ================= */
// app.use("/api/request", requestRoutes);
// app.use("/api/customers", customerRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/categories", categoryRoutes);
// app.use("/api/vendors", vendorRoutes);
// app.use("/api/quotations", quotationRoutes);
// app.use("/api/invoices", invoiceRoutes);
// app.use("/api/customerRegistration", customerRegistrationRoute);
// app.use("/api/customer", customerLoginRoute);
// app.use("/api/customer", customerDashboard);

// app.use("/api/customer", customerDashboard);
// app.use("/api/search", searchRoutes);
// // app.use("/api/request", requestRoutes); // ✅ REQUEST API
// // app.use("/api", vendorRequestRoute);

// /* ================= SERVER ================= */

// app.listen(5001, () => {
//   console.log("🚀 Server running on port 5001");
// });








import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import customerDashboard from "./routes/customerDashboard.js";
import customerLoginRoute from "./routes/customerLogin.js";
import customerRoutes from "./routes/customerRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import vendorRoutes from "./routes/vendorRoutes.js";
import quotationRoutes from "./routes/quotationRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import customerRegistrationRoute from "./routes/customerRegistration.js";
import searchRoutes from "./routes/searchRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* MongoDB */

mongoose
  .connect(
    // "mongodb+srv://Bookfatafat_DB_RK:RSM%23%409834@bkfcluster.po2uzdw.mongodb.net/BookFatafatDB"
    "mongodb+srv://Bookfatafat_DB_RK:RSM%23%409834@bkfcluster.po2uzdw.mongodb.net/BookFatafatDB"
  )
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

/* Routes */

app.use("/api/request", requestRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/quotations", quotationRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/customerRegistration", customerRegistrationRoute);
app.use("/api/customer", customerLoginRoute);
app.use("/api/customer", customerDashboard);
app.use("/api/search", searchRoutes);

/* Server */

app.listen(5001, () => {
  console.log("🚀 Server running on port 5001");
});