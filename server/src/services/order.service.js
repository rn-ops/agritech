import mongoose from "mongoose";
import { Order, OrderItem } from "../models/order.model.js";
import Product from "../models/product.model.js";
import { AppError } from "../utils/app-error.js";
import { validId, positiveNumber } from "../utils/validation.js";

function orderFilter(user) {
  return user.role === "admin" ? {} : { user: user.id };
}

export async function listOrders(user) {
  const orders = await Order.find(orderFilter(user)).sort({ createdAt: -1 }).lean();
  const orderIds = orders.map((order) => order._id);
  const items = await OrderItem.find({ order: { $in: orderIds } }).lean();
  const itemsByOrder = new Map();
  for (const item of items) {
    const list = itemsByOrder.get(item.order.toString()) || [];
    list.push(item);
    itemsByOrder.set(item.order.toString(), list);
  }
  return orders.map((order) => ({
    ...order,
    items: itemsByOrder.get(order._id.toString()) || [],
  }));
}

export async function createOrder(user, input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AppError(400, "Request body must be a JSON object");
  }
  if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 20) {
    throw new AppError(400, "An order must contain between 1 and 20 items");
  }

  const quantities = new Map();
  for (const item of input.items) {
    const productId = validId(item?.productId, "Product id").toString();
    const quantity = positiveNumber(item?.quantity, "Quantity", { integer: true });
    const totalQuantity = (quantities.get(productId) || 0) + quantity;
    if (totalQuantity > 1000) {
      throw new AppError(400, "Order quantity cannot exceed 1000 units per product");
    }
    quantities.set(productId, totalQuantity);
  }

  const products = [];
  let order;
  try {
    for (const [productId, quantity] of quantities) {
      const product = await Product.findOneAndUpdate(
        { _id: new mongoose.Types.ObjectId(productId), isActive: true, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true },
      );
      if (!product) {
        throw new AppError(409, "A product is unavailable or has insufficient stock");
      }
      products.push({ product, quantity });
    }

    const totalAmount = Number(
      products.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0).toFixed(2),
    );
    order = await Order.create({ user: user.id, totalAmount });
    await OrderItem.insertMany(
      products.map(({ product, quantity }) => ({
        order: order._id,
        product: product._id,
        productName: product.name,
        quantity,
        unitPrice: product.price,
      })),
    );
    const items = await OrderItem.find({ order: order._id }).lean();
    return { ...order.toObject(), items };
  } catch (error) {
    const rollback = await Promise.allSettled([
      ...products.map(({ product, quantity }) =>
        Product.updateOne({ _id: product._id }, { $inc: { stock: quantity } }),
      ),
      ...(order
        ? [OrderItem.deleteMany({ order: order._id }), Order.deleteOne({ _id: order._id })]
        : []),
    ]);
    const failures = rollback.filter((result) => result.status === "rejected");
    if (failures.length) {
      throw new AggregateError(
        [error, ...failures.map((result) => result.reason)],
        "Order failed and inventory rollback was incomplete",
      );
    }
    throw error;
  }
}

export async function getOrder(id, user) {
  const order = await Order.findOne({
    _id: validId(id, "Order id"),
    ...orderFilter(user),
  }).lean();
  if (!order) {
    throw new AppError(404, "Order not found");
  }
  const items = await OrderItem.find({ order: order._id }).lean();
  return { ...order, items };
}
