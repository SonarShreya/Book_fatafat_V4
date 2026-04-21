// // // import mongoose from "mongoose";

// // // const customerLoginSchema = new mongoose.Schema({
// // //   name: {
// // //     type: String,
// // //     required: true,
// // //   },
// // //   phone: {
// // //     type: String,
// // //   },
// // //   email: {
// // //     type: String,
// // //     required: true,
// // //     unique: true,
// // //     lowercase: true,
// // //   },
// // //   password: {
// // //     type: String,
// // //     required: true,
// // //   },
// // //   address: {
// // //     type: String,
// // //   },
// // //   zipCode: {
// // //     type: String,
// // //   },
// // //   createdAt: {
// // //     type: Date,
// // //     default: Date.now,
// // //   },
// // // });

// // // const CustomerLogin = mongoose.model("CustomerLogin", customerLoginSchema);

// // // export default CustomerLogin;








// // import mongoose from "mongoose";

// // const customerLoginSchema = new mongoose.Schema({

// //   name: { type: String, required: true },

// //   phone: String,

// //   email: {
// //     type: String,
// //     required: true,
// //     unique: true,
// //     lowercase: true
// //   },

// //   password: { type: String, required: true },

// //   address: String,

// //   zipCode: String,

// //   createdAt: {
// //     type: Date,
// //     default: Date.now
// //   }

// // });

// // export default mongoose.model("CustomerLogin", customerLoginSchema);















// import mongoose from "mongoose";

// const customerLoginSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   phone: String,
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true
//   },
//   password: { type: String, required: true },
//   address: String,
//   zipCode: String,
//   createdAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// export default mongoose.model("CustomerLogin", customerLoginSchema);










import mongoose from "mongoose";

const customerLoginSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: { type: String, required: true },
  address: String,
  zipCode: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// ✅ FIX: prevent overwrite error
export default mongoose.models.CustomerLogin ||
       mongoose.model("CustomerLogin", customerLoginSchema);