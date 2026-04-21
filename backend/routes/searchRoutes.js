

// // // // import express from "express";
// // // // import Vendor from "../models/Vendor.js";
// // // // import Product from "../models/Product.js";
// // // // import Category from "../models/Category.js";

// // // // const router = express.Router();

// // // // router.get("/", async (req, res) => {
// // // //   try {

// // // //     const q = req.query.q;

// // // //     if (!q) {
// // // //       return res.json({
// // // //         vendors: [],
// // // //         products: [],
// // // //         categories: []
// // // //       });
// // // //     }

// // // //     const vendors = await Vendor.find({
// // // //       companyName: { $regex: q, $options: "i" }
// // // //     });

// // // //     const products = await Product.find({
// // // //       name: { $regex: q, $options: "i" }
// // // //     });

// // // //     const categories = await Category.find({
// // // //       name: { $regex: q, $options: "i" }
// // // //     });

// // // //     res.json({
// // // //       vendors,
// // // //       products,
// // // //       categories
// // // //     });

// // // //   } catch (error) {

// // // //     console.log(error);

// // // //     res.status(500).json({
// // // //       message: "Server Error"
// // // //     });

// // // //   }
// // // // });

// // // // export default router;




















// // // import express from "express";
// // // import Vendor from "../models/Vendor.js";
// // // import Product from "../models/Product.js";
// // // import Category from "../models/Category.js";

// // // const router = express.Router();

// // // router.get("/", async (req, res) => {

// // //   try {

// // //     const q = req.query.q;

// // //     if (!q) {
// // //       return res.json({
// // //         vendors: [],
// // //         products: [],
// // //         categories: []
// // //       });
// // //     }

// // //     const vendors = await Vendor.find({
// // //       companyName: { $regex: q, $options: "i" }
// // //     });

// // //     const products = await Product.find({
// // //       name: { $regex: q, $options: "i" }
// // //     });

// // //     const categories = await Category.find({
// // //       name: { $regex: q, $options: "i" }
// // //     });

// // //     res.json({
// // //       vendors,
// // //       products,
// // //       categories
// // //     });

// // //   } catch (error) {

// // //     console.log(error);

// // //     res.status(500).json({
// // //       message: "Server error"
// // //     });

// // //   }

// // // });

// // // export default router;
















// // import express from "express";
// // import Vendor from "../models/Vendor.js";
// // import Product from "../models/Product.js";
// // import Category from "../models/Category.js";

// // export const search = async (req, res) => {
// //   try {
// //     const { q } = req.query;
// //     const query = q ? q.trim() : "";

// //     if (!query) return res.status(200).json({ vendors: [], products: [], categories: [] });

// //     // Search vendors
// //     const vendors = await Vendor.find({
// //       companyName: { $regex: query, $options: "i" }
// //     }).select("-password"); // don't send password

// //     // Search products
// //     const products = await Product.find({
// //       name: { $regex: query, $options: "i" }
// //     });

// //     // Search categories
// //     const categories = await Category.find({
// //       name: { $regex: query, $options: "i" }
// //     });

// //     res.json({ vendors, products, categories });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };
// // export default router;


































// import express from "express";
// import Vendor from "../models/Vendor.js";
// import Product from "../models/Product.js";
// import Category from "../models/Category.js";

// const router = express.Router();

// // GET /api/search?q=keyword
// router.get("/", async (req, res) => {
//   try {
//     const { q } = req.query;
//     const query = q ? q.trim() : "";

//     if (!query) {
//       return res.status(200).json({ vendors: [], products: [], categories: [] });
//     }

//     // ----------------- SEARCH VENDORS -----------------
//     const vendors = await Vendor.find({
//       companyName: { $regex: query, $options: "i" } // case-insensitive search
//     }).select("-password"); // exclude password

//     // ----------------- SEARCH PRODUCTS -----------------
//     const products = await Product.find({
//       name: { $regex: query, $options: "i" }
//     });

//     // ----------------- SEARCH CATEGORIES -----------------
//     const categories = await Category.find({
//       name: { $regex: query, $options: "i" }
//     });

//     return res.json({ vendors, products, categories });
//   } catch (error) {
//     console.error("Search error:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;




























import express from "express";
import Vendor from "../models/Vendor.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

const router = express.Router();

// GET /api/search?q=keyword
router.get("/", async (req, res) => {
  try {
    const { q } = req.query;
    const query = q ? q.trim() : "";

    if (!query) {
      return res.status(200).json({ vendors: [], products: [], categories: [] });
    }

    // ----------------- SEARCH VENDORS -----------------
    // Search by companyName OR email
    const vendors = await Vendor.find({
      $or: [
        { companyName: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } } // <-- added email search
      ]
    }).select("-password"); // exclude password

    // ----------------- SEARCH PRODUCTS -----------------
    const products = await Product.find({
      name: { $regex: query, $options: "i" }
    });

    // ----------------- SEARCH CATEGORIES -----------------
    const categories = await Category.find({
      name: { $regex: query, $options: "i" }
    });

    return res.json({ vendors, products, categories });
  } catch (error) {
    console.error("Search error:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;