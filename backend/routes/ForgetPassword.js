
import express from 'express';
import Customer from '../models/Customer.js';

const router = express.Router();

router.post('/forgot-password', async (req, res) => {
  try {
    const { email, mobile, emailOrMobile } = req.body;

    const input = emailOrMobile || email || mobile;

    console.log("======================= Input:", req.body, "===============", input);

    if (!input) {
      return res.status(400).json({ message: "Email or Mobile is required" });
    }

    const customer = await Customer.findOne({
      $or: [
        { email: input },
        { mobile: input }
      ]
    });

    if (!customer) {
      return res.status(400).json({ message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    console.log("Generated OTP:", otp);

    res.json({ 
      message: "OTP sent successfully",
      otp: otp // for testing only—remove in production
    });

  } catch (err) {
    console.error("Forgot Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
