import Crop from "../models/crop.model.js";
import Farm from "../models/farm.model.js";
import { Order, OrderItem } from "../models/order.model.js";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";
import { validId } from "../utils/validation.js";

export async function listUsers() {
  return User.find().select("name email role createdAt").sort({ createdAt: -1 }).lean();
}

export async function getReports() {
  const [users, farms, crops, orders, products] = await Promise.all([
    User.countDocuments(),
    Farm.countDocuments(),
    Crop.countDocuments(),
    Order.countDocuments(),
    Product.countDocuments({ isActive: true }),
  ]);
  return { users, farms, crops, orders, products };
}

export async function updateUserRole(id, role, actorId) {
  if (!["farmer", "admin"].includes(role)) {
    throw new AppError(400, "Role must be farmer or admin");
  }
  const user = await User.findById(validId(id, "User id"));
  if (!user) {
    throw new AppError(404, "User not found");
  }
  if (user.id === actorId && role !== "admin") {
    throw new AppError(409, "You cannot remove your own admin access");
  }
  if (user.role === "admin" && role === "farmer") {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount <= 1) {
      throw new AppError(409, "The last admin account cannot be demoted");
    }
  }
  user.role = role;
  await user.save();
  return User.findById(user._id).select("name email role createdAt");
}

export async function listOrders() {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 }).lean();
  const items = await OrderItem.find({
    order: { $in: orders.map((order) => order._id) },
  }).lean();
  const byOrder = new Map();
  for (const item of items) {
    const orderId = item.order.toString();
    byOrder.set(orderId, [...(byOrder.get(orderId) || []), item]);
  }
  return orders.map((order) => ({
    ...order,
    items: byOrder.get(order._id.toString()) || [],
  }));
}

export async function updateOrderStatus(id, status) {
  if (!["processing", "completed"].includes(status)) {
    throw new AppError(400, "Order status is invalid");
  }
  const order = await Order.findById(validId(id, "Order id"));
  if (!order) {
    throw new AppError(404, "Order not found");
  }
  const nextStatus = { placed: "processing", processing: "completed" }[order.status];
  if (nextStatus !== status) {
    throw new AppError(409, `An order in ${order.status} status cannot move to ${status}`);
  }
  order.status = status;
  await order.save();
  return order;
}

