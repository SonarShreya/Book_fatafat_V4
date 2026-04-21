// import express from "express";
// import bcrypt from "bcryptjs";
// import Customer from "../models/customerRegistration.js";

// const router = express.Router();

// // POST: Customer Registration
// router.post("/registration", async (req, res) => {
//   try {
//     const { name, phone, email, password, confirmPassword, address, zipCode } = req.body;

//     // Validation
//     if (!name || !phone || !email || !password || !confirmPassword || !address || !zipCode) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (password !== confirmPassword) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }

//     // Check existing email
//     const existingCustomer = await Customer.findOne({ email });
//     if (existingCustomer) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Save new customer
//     const newCustomer = new Customer({
//       name,
//       phone,
//       email,
//       password: hashedPassword,
//       address,
//       zipCode,
//     });

//     await newCustomer.save();

//     res.status(201).json({ message: "Registration successful" });

//   } catch (error) {
//     console.error("Registration Error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;



















import express from "express";
import bcrypt from "bcryptjs";
import Customer from "../models/customerLogin.js";

const router = express.Router();

router.post("/registration", async (req, res) => {
  try {
    const { name, phone, email, password, confirmPassword, address, zipCode } =
      req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All required fields are needed",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const existingCustomer = await Customer.findOne({
      email: email.toLowerCase(),
    });

    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newCustomer = new Customer({
      name,
      phone,
      email: email.toLowerCase(),
      password: hashedPassword,
      address,
      zipCode,
    });

    await newCustomer.save();

    res.status(201).json({
      success: true,
      message: "Registration successful",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

export default router;