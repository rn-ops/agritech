import Product from "../models/product.model.js";
import { AppError } from "../utils/app-error.js";
import { allowedFields, positiveNumber, requiredText, validId } from "../utils/validation.js";

const productFields = ["sku", "name", "category", "description", "price", "stock"];

function productInput(input, partial = false) {
  const data = allowedFields(input || {}, productFields);
  if (!partial || Object.hasOwn(data, "name")) {
    data.name = requiredText(data.name, "Product name", 120);
  }
  if (!partial || Object.hasOwn(data, "category")) {
    data.category = requiredText(data.category, "Category", 80);
  }
  if (Object.hasOwn(data, "sku")) {
    if (typeof data.sku !== "string" || data.sku.trim().length > 40) {
      throw new AppError(400, "SKU must be at most 40 characters");
    }
    data.sku = data.sku.trim().toUpperCase();
    if (!data.sku) delete data.sku;
  }
  if (Object.hasOwn(data, "description")) {
    if (typeof data.description !== "string" || data.description.length > 1000) {
      throw new AppError(400, "Description must be at most 1000 characters");
    }
    data.description = data.description.trim();
  }
  if (!partial || Object.hasOwn(data, "price")) {
    data.price = positiveNumber(data.price, "Price", { allowZero: true });
    data.price = Number(data.price.toFixed(2));
  }
  if (!partial || Object.hasOwn(data, "stock")) {
    data.stock = positiveNumber(data.stock, "Stock", { allowZero: true, integer: true });
  }
  if (!Object.keys(data).length) {
    throw new AppError(400, "Provide at least one product field to update");
  }
  return data;
}

export async function listProducts(includeInactive = false) {
  const filter = includeInactive ? {} : { isActive: true };
  return Product.find(filter).sort({ category: 1, name: 1 }).lean();
}

export async function createProduct(input) {
  return Product.create(productInput(input));
}

export async function updateProduct(id, input) {
  const product = await Product.findByIdAndUpdate(
    validId(id, "Product id"),
    { $set: productInput(input, true) },
    { new: true, runValidators: true },
  );
  if (!product) {
    throw new AppError(404, "Product not found");
  }
  return product;
}

export async function deactivateProduct(id) {
  const product = await Product.findByIdAndUpdate(
    validId(id, "Product id"),
    { $set: { isActive: false } },
    { new: true },
  );
  if (!product) {
    throw new AppError(404, "Product not found");
  }
  return product;
}
