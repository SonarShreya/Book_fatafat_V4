// // import express from "express";
// // import bcrypt from "bcryptjs";
// // import jwt from "jsonwebtoken";
// // import customerRegistration from "../models/customerRegistrationjs";

// // const router = express.Router();

// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     if (!email || !password) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email and Password required",
// //       });
// //     }

// //     const customer = await CustomerLogin.findOne({
// //       email: email.toLowerCase(),
// //     });

// //     if (!customer) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "User not registered",
// //       });
// //     }

// //     const isMatch = await bcrypt.compare(password, customer.password);

// //     if (!isMatch) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Invalid Password",
// //       });
// //     }

// //     const token = jwt.sign(
// //       { id: customer._id },
// //       "bookfatafat_secret_key",
// //       { expiresIn: "1d" }
// //     );

// //     res.status(200).json({
// //       success: true,
// //       message: "Login Successful",
// //       token,
// //       customer: {
// //         id: customer._id,
// //         name: customer.name,
// //         email: customer.email,
// //       },
// //     });

// //   } catch (error) {
// //     console.error("Login Error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Server Error",
// //     });
// //   }
// // });
// // router.get("/all", async (req, res) => {
// //   try {
// //     const customers = await CustomerLogin.find().select("name email phone address zipCode");
// //     res.json(customers);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });
// // export default router;





// import express from "express";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import CustomerLogin from "../models/CustomerLogin.js"; // ✅ CORRECT MODEL

// const router = express.Router();

// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     console.log("LOGIN EMAIL:", email);

//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Email and Password required",
//       });
//     }

//     // ✅ FIND USER FROM CORRECT COLLECTION
//     const customer = await CustomerLogin.findOne({
//       email: email.toLowerCase(),
//     });

//     if (!customer) {
//       return res.status(401).json({
//         success: false,
//         message: "User not registered",
//       });
//     }

//     const isMatch = await bcrypt.compare(password, customer.password);

//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid Password",
//       });
//     }

//     const token = jwt.sign(
//       { id: customer._id },
//       "bookfatafat_secret_key",
//       { expiresIn: "1d" }
//     );

//     res.status(200).json({
//       success: true,
//       message: "Login Successful",
//       token,
//       customer: {
//         _id: customer._id,   // ✅ IMPORTANT (_id not id)
//         name: customer.name,
//         email: customer.email,
//       },
//     });

//   } catch (error) {
//     console.error("Login Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// });
// router.get("/", async (req, res) => {
//   try {
//     const customers = await CustomerLogin.find().select("-password");

//     res.status(200).json(customers);
//   } catch (error) {
//     console.error("Customer Fetch Error:", error);
//     res.status(500).json({ message: "Server Error" });
//   }
// });
// export default router;





import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import CustomerLogin from "../models/CustomerLogin.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("LOGIN EMAIL:", email);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password required",
      });
    }

    // ✅ YOUR ORIGINAL CODE (UNCHANGED)
    const customer = await CustomerLogin.findOne({
      email: email.toLowerCase(),
    });

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: "User not registered",
      });
    }

    // ✅ FIX APPLIED HERE ONLY
    let isMatch = false;

    if (customer.password && customer.password.startsWith("$2")) {
      isMatch = await bcrypt.compare(password, customer.password);
    } else {
      isMatch = password === customer.password;
    }

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      { id: customer._id },
      "bookfatafat_secret_key",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      customer: {
        _id: customer._id,
        name: customer.name,
        email: customer.email,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const customers = await CustomerLogin.find().select("-password");

    res.status(200).json(customers);
  } catch (error) {
    console.error("Customer Fetch Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;