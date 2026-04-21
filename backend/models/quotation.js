// // import mongoose from "mongoose";

// // const itemSchema = mongoose.Schema({
// //   id: String,
// //   name: String,
// //   qty: Number,
// //   price: Number,
// //   total: Number,
// // });

// // const quotationSchema = mongoose.Schema(
// //   {
// //     customerName: String,
// //     items: [itemSchema],
// //     subTotal: Number,
// //     discount: Number,
// //     grandTotal: Number,
// //     paidAmount: Number,
// //     pendingAmount: Number,
// //     status: String,
// //     validDate: Date,
// //   },
// //   { timestamps: true }
// // );

// // const Quotation = mongoose.model("Quotation", quotationSchema);

// // export default Quotation;

















// import mongoose from "mongoose";

// const quotationSchema = new mongoose.Schema(
//   {
//     customerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Vendor",
//       required: true,
//     },

//     customerName: {
//       type: String,
//       required: true,
//     },

//     items: [
//       {
//         id: String,
//         name: String,
//         qty: Number,
//         price: Number,
//         total: Number,
//       },
//     ],

//     subTotal: {
//       type: Number,
//       required: true,
//     },

//     discount: Number,
//     grandTotal: Number,
//     paidAmount: Number,
//     pendingAmount: Number,
//     status: String,
//     validDate: String,
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Quotation", quotationSchema);

















import mongoose from "mongoose";

const quotationSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    items: [
      {
        id: String,
        name: String,
        qty: Number,
        price: Number,
        total: Number,
      },
    ],

    subTotal: Number,
    discount: Number,
    grandTotal: Number,
    paidAmount: Number,
    pendingAmount: Number,
    status: String,
    validDate: String,
  },
  { timestamps: true }
);

export default mongoose.model("Quotation", quotationSchema);
