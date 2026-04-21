// import mongoose from "mongoose";

// const categorySchema = new mongoose.Schema(
//   {
//     vendorId: {
//       type: String,
//       required: true,
//     },
//     name: {
//       type: String,
//       required: true,
//     },
//     desc: {
//       type: String,
//     },
//     status: {
//       type: String,
//       default: "Active",
//     },
//   },
//   { timestamps: true }
// );

// const Category = mongoose.model("Category", categorySchema);

// export default Category; // ✅ VERY IMPORTANT

















import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    vendorId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
    },
    status: {
      type: String,
      default: "Active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
