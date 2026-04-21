// // import express from "express";
// // const router = express.Router();
// // import Request from "../models/Request.js";

// // router.delete("/:id", async (req, res) => {

// //   try {

// //     await Request.findByIdAndDelete(req.params.id);

// //     res.json({ message: "Request deleted" });

// //   } catch (error) {

// //     res.status(500).json({ message: "Delete failed" });

// //   }

// // });
// // router.put("/:id", async (req, res) => {

// //   try {

// //     await Request.findByIdAndUpdate(
// //       req.params.id,
// //       req.body,
// //       { new: true }
// //     );

// //     res.json({ message: "Request updated" });

// //   } catch (error) {

// //     res.status(500).json({ message: "Update failed" });

// //   }

// // });
// // // GET ALL REQUESTS FOR VENDOR
// // router.get("/vendorrequest", async (req, res) => {

// //   try {

// //     const requests = await Request.find().sort({ createdAt: -1 });

// //     res.json(requests);

// //   } catch (error) {

// //     console.error(error);
// //     res.status(500).json({ message: "Error fetching vendor requests" });

// //   }

// // });


// // export default router;
























// const express = require("express");
// const router = express.Router();
// const Request = require("../models/Request");


// // SEND REQUEST

// router.post("/", async (req, res) => {

//   try {

//     const newRequest = new Request(req.body);

//     await newRequest.save();

//     res.json({
//       success: true,
//       message: "Request sent successfully"
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).json({
//       message: "Error sending request"
//     });

//   }

// });


// // GET CUSTOMER REQUESTS

// router.get("/my-requests/:customerId", async (req, res) => {

//   try {

//     const requests = await Request.find({
//       customerId: req.params.customerId
//     }).sort({ createdAt: -1 });

//     res.json(requests);

//   } catch (error) {

//     res.status(500).json({
//       message: "Error fetching requests"
//     });

//   }

// });

// module.exports = router;