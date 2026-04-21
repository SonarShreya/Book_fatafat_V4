
// // // // import express from "express";
// // // // import Product from "../models/Product.js";
// // // // const router = express.Router();

// // // // // CREATE
// // // // router.post("/", async (req, res) => {
// // // //   try {
// // // //     const { name, cost, status } = req.body;
// // // //     const product = new Product({
// // // //       name,
// // // //       cost,
// // // //       status,
// // // //       qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// // // //     });
// // // //     await product.save();
// // // //     res.status(201).json(product);
// // // //   } catch (err) {
// // // //     res.status(500).json({ message: err.message });
// // // //   }
// // // // });

// // // // // GET ALL
// // // // router.get("/", async (req, res) => {
// // // //   const products = await Product.find().sort({ createdAt: -1 });
// // // //   res.json(products);
// // // // });

// // // // // UPDATE
// // // // router.put("/:id", async (req, res) => {
// // // //   const { name, cost, status } = req.body;
// // // //   const updated = await Product.findByIdAndUpdate(req.params.id, {
// // // //     name,
// // // //     cost,
// // // //     status,
// // // //     qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// // // //   }, { new: true });
// // // //   res.json(updated);
// // // // });

// // // // // DELETE
// // // // router.delete("/:id", async (req, res) => {
// // // //   await Product.findByIdAndDelete(req.params.id);
// // // //   res.json({ message: "Product Deleted Successfully" });
// // // // });

// // // // export default router;




















// // // import express from "express";
// // // import Product from "../models/Product.js";

// // // const router = express.Router();

// // // // CREATE
// // // router.post("/", async (req, res) => {
// // //   try {
// // //     const { name, cost, status } = req.body;

// // //     const product = new Product({
// // //       name,
// // //       cost,
// // //       status,
// // //       qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// // //     });

// // //     await product.save();
// // //     res.status(201).json(product);

// // //   } catch (err) {
// // //     res.status(500).json({ message: err.message });
// // //   }
// // // });




// // // router.get("/products", async (req, res) => {
// // //   try {
// // //     const vendors = await products.find();
// // //     res.status(200).json(products);
// // //   } catch (err) {
// // //     console.error("Error fetching vendors:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });
// // // // GET ALL (ONLY ID + NAME)
// // // router.get("/", async (req, res) => {
// // //   try {
// // //     const products = await Product.find()
// // //       .select("_id name")   // ✅ only id and name
// // //       .sort({ createdAt: -1 });

// // //     res.json(products);

// // //   } catch (err) {
// // //     res.status(500).json({ message: err.message });
// // //   }
// // // });

// // // // UPDATE
// // // router.put("/:id", async (req, res) => {
// // //   try {
// // //     const { name, cost, status } = req.body;

// // //     const updated = await Product.findByIdAndUpdate(
// // //       req.params.id,
// // //       {
// // //         name,
// // //         cost,
// // //         status,
// // //         qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// // //       },
// // //       { new: true }
// // //     );

// // //     res.json(updated);

// // //   } catch (err) {
// // //     res.status(500).json({ message: err.message });
// // //   }
// // // });

// // // // DELETE
// // // router.delete("/:id", async (req, res) => {
// // //   try {
// // //     await Product.findByIdAndDelete(req.params.id);
// // //     res.json({ message: "Product Deleted Successfully" });

// // //   } catch (err) {
// // //     res.status(500).json({ message: err.message });
// // //   }
// // // });



// // // export default router;



















// // import express from "express";
// // import Product from "../models/Product.js";

// // const router = express.Router();

// // // CREATE
// // router.post("/", async (req, res) => {
// //   try {
// //     const { name, cost, status } = req.body;

// //     const product = new Product({
// //       name,
// //       cost,
// //       status,
// //       qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// //     });

// //     await product.save();
// //     res.status(201).json(product);

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // GET ALL (ONLY ID + NAME)
// // router.get("/", async (req, res) => {
// //   try {
// //     const products = await Product.find()
// //       .select("_id name")
// //       .sort({ createdAt: -1 });

// //     res.json(products);

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // UPDATE
// // router.put("/:id", async (req, res) => {
// //   try {
// //     const { name, cost, status } = req.body;

// //     const updated = await Product.findByIdAndUpdate(
// //       req.params.id,
// //       {
// //         name,
// //         cost,
// //         status,
// //         qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
// //       },
// //       { new: true }
// //     );

// //     res.json(updated);

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // DELETE
// // router.delete("/:id", async (req, res) => {
// //   try {
// //     await Product.findByIdAndDelete(req.params.id);
// //     res.json({ message: "Product Deleted Successfully" });

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // export default router;






















// import express from "express";
// import Product from "../models/Product.js";

// const router = express.Router();

// // CREATE PRODUCT
// router.post("/", async (req, res) => {
//   try {
//     const { name, cost, status } = req.body;

//     const product = new Product({
//       name,
//       cost,
//       status,
//       qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`,
//     });

//     await product.save();
//     res.status(201).json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET ALL PRODUCTS
// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find().sort({ createdAt: -1 });
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // UPDATE PRODUCT
// router.put("/:id", async (req, res) => {
//   try {
//     const { name, cost, status } = req.body;

//     const updated = await Product.findByIdAndUpdate(
//       req.params.id,
//       {
//         name,
//         cost,
//         status,
//         qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`,
//       },
//       { new: true }
//     );

//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // DELETE PRODUCT
// router.delete("/:id", async (req, res) => {
//   try {
//     await Product.findByIdAndDelete(req.params.id);
//     res.json({ message: "Product Deleted Successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;























import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ================= CREATE PRODUCT =================
router.post("/", async (req, res) => {
  try {
    const { name, cost, status } = req.body;

    const product = new Product({
      name,
      cost,
      status,
      qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
    });

    await product.save();
    res.status(201).json(product);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= GET ALL PRODUCTS =================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= UPDATE PRODUCT =================
router.put("/:id", async (req, res) => {
  try {
    const { name, cost, status } = req.body;

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        cost,
        status,
        qr: `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${name}`
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= DELETE PRODUCT =================
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
