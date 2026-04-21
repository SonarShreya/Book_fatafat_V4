// // // // // import mongoose from "mongoose";

// // // // // const requestSchema = new mongoose.Schema(
// // // // //   {
// // // // //     type: String, // vendor | product | category
// // // // //     itemId: String,

// // // // //     // Vendor/Product/Category info
// // // // //     vendorName: String,
// // // // //     ownerName: String,
// // // // //     vendorEmail: String,
// // // // //     vendorPhone: String,
// // // // //     businessCategory: String,
// // // // //     address: String,

// // // // //     productName: String,
// // // // //     price: Number,
// // // // //     description: String,

// // // // //     categoryName: String,

// // // // //     // Customer info
// // // // //     customerId: String,
// // // // //     customerName: String,
// // // // //     customerEmail: String,
// // // // //     customerPhone: String,
// // // // //     customerAddress: String,
// // // // //   },
// // // // //   { timestamps: true }
// // // // // );

// // // // // export default mongoose.model("Request", requestSchema);


















// // // // import mongoose from "mongoose";

// // // // const requestSchema = new mongoose.Schema(
// // // //   {
// // // //     type: String,
// // // //     itemId: mongoose.Schema.Types.ObjectId,

// // // //     // Vendor
// // // //     vendorName: String,
// // // //     ownerName: String,
// // // //     vendorEmail: String,
// // // //     vendorPhone: String,
// // // //     businessCategory: String,
// // // //     address: String,

// // // //     // Product
// // // //     productName: String,
// // // //     price: Number,
// // // //     description: String,

// // // //     // Category
// // // //     categoryName: String,

// // // //     // Customer
// // // //     customerId: mongoose.Schema.Types.ObjectId,
// // // //     customerName: String,
// // // //     customerEmail: String,
// // // //     customerPhone: String,
// // // //     customerAddress: String,
// // // //   },
// // // //   { timestamps: true }
// // // // );

// // // // export default mongoose.model("Request", requestSchema);
















































// // // import mongoose from "mongoose";

// // // const requestSchema = new mongoose.Schema(
// // //   {
// // //     type: String,
// // //     itemId: mongoose.Schema.Types.ObjectId,

// // //     vendorName: String,
// // //     productName: String,
// // //     price: Number,
// // //     categoryName: String,

// // //     customerId: mongoose.Schema.Types.ObjectId,
// // //     customerName: String,
// // //     customerEmail: String,
// // //   },
// // //   { timestamps: true }
// // // );

// // // export default mongoose.model("Request", requestSchema);









// // import mongoose from "mongoose";

// // const requestSchema = new mongoose.Schema(
// //   {
// //     type: { type: String, required: true },
// //     itemId: { type: mongoose.Schema.Types.ObjectId, required: true },

// //     vendorName: String,
// //     productName: String,
// //     price: Number,
// //     categoryName: String,

// //     customerId: { type: mongoose.Schema.Types.ObjectId, required: true },
// //     customerName: String,
// //     customerEmail: String,
// //   },
// //   { timestamps: true }
// // );

// // export default mongoose.models.Request ||
// //   mongoose.model("Request", requestSchema);





// import mongoose from "mongoose";

// const requestSchema = new mongoose.Schema(
//   {
//     type: String,
//     itemId: mongoose.Schema.Types.ObjectId,

//     // Item details
//     vendorName: String,
//     productName: String,
//     price: Number,
//     categoryName: String,

//     // Customer details
//     customerId: mongoose.Schema.Types.ObjectId,
//     customerName: String,
//     customerEmail: String,
//     customerPhone: String,
//     customerAddress: String,
//     customerZipCode: String,
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Request", requestSchema);







import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  type: String,
  itemId: String,
  customerId: String,

  // ✅ CUSTOMER DETAILS
  name: String,
  email: String,
  phone: String,
  address: String,
  zipCode: String,

  // OPTIONAL
  vendorName: String,
  productName: String,
  categoryName: String,
  price: Number,

}, { timestamps: true });

export default mongoose.model("Request", requestSchema);