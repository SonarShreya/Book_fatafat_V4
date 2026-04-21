// import mongoose from "mongoose";

// const invoiceSchema = new mongoose.Schema(
//   {
//     invoiceCode: {
//       type: String,
//       unique: true,
//     },

//     customerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Vendor",
//       required: true,
//     },

//     name: String,

//     items: [
//       {
//         productId: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "Product",
//         },
//         name: String,
//         qty: Number,
//         price: Number,
//         total: Number,
//       },
//     ],

//     subTotal: Number,
//     discount: Number,
//     grandTotal: Number,
//     paidAmount: Number,
//     pendingAmount: Number,

//     status: {
//       type: String,
//       enum: ["Paid", "Pending", "Partial"],
//       default: "Pending",
//     },

//     validDate: Date,
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Invoice", invoiceSchema);





















import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    invoiceCode: {
      type: String,
      unique: true,
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    name: String,

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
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

    status: {
      type: String,
      enum: ["Paid", "Pending", "Partial"],
      default: "Pending",
    },

    validDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);