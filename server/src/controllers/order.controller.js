import * as orderService from "../services/order.service.js";

export async function listOrders(request, response) {
  const orders = await orderService.listOrders(request.user);
  response.json({ success: true, data: { orders } });
}

export async function createOrder(request, response) {
  const order = await orderService.createOrder(request.user, request.body);
  response.status(201).json({ success: true, data: { order } });
}

export async function getOrder(request, response) {
  const order = await orderService.getOrder(request.params.id, request.user);
  response.json({ success: true, data: { order } });
}
