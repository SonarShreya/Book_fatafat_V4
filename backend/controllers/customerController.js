import Customer from "../models/customerRegistration.js";

export const getAllCustomers = async (req, res) => {
  try {

    const customers = await Customer.find();

    res.json(customers);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error" });

  }
};
export const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const customer = new Customer({ name, email, phone, address });
    await customer.save();
    res.status(201).json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
export default { getAllCustomers, createCustomer };