const Product = require("../models/product");

const getProducts = async (category) => {
  let filter = {};
  if (category) {
    filter.category = category;
  }

  return await Product.find(filter).populate("category");
};

const getProduct = async (id) => {
  return await Product.findById(id).populate("category");
};

const addProduct = async (name, description, price, category) => {
  const newProduct = new Product({
    name,
    description,
    price,
    category,
  });

  await newProduct.save();
  return newProduct;
};

const updateProduct = async (id, name, description, price, category) => {
  return await Product.findByIdAndUpdate(
    id,
    { name, description, price, category },
    { new: true }
  );
};

const deleteProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};

module.exports = {
  getProducts,
  getProduct,
  addProduct,
  updateProduct,
  deleteProduct,
};
