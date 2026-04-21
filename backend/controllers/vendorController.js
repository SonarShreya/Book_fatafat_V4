const Vendor = require("../models/Vendor");
const bcrypt = require("bcryptjs");


// ✅ Generate Vendor ID
const generateVendorId = async () => {
  const year = new Date().getFullYear();

  const lastVendor = await Vendor.findOne({
    vendorId: { $regex: `^VEN${year}` }
  }).sort({ createdAt: -1 });

  let newNumber = 1;

  if (lastVendor) {
    const lastNumber = parseInt(lastVendor.vendorId.split("-")[1]);
    newNumber = lastNumber + 1;
  }

  return `VEN${year}-${String(newNumber).padStart(3, "0")}`;
};



// ✅ Vendor Registration
exports.registerVendor = async (req, res) => {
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

    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ message: "Vendor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const vendorId = await generateVendorId();

    const newVendor = new Vendor({
      vendorId,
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
      message: "Vendor Registered Successfully",
      vendorId: vendorId
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};



// ✅ Vendor Login (Email / Phone / VendorId)
exports.loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({
      $or: [
        { email: email },
        { phone: email },
        { vendorId: email }
      ]
    });

    if (!vendor) {
      return res.status(400).json({ message: "Vendor not found" });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    res.status(200).json({
      message: "Login Successful",
      vendorId: vendor.vendorId
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
