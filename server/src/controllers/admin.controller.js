import * as adminService from "../services/admin.service.js";

export async function listUsers(_request, response) {
  const users = await adminService.listUsers();
  response.json({ success: true, data: { users } });
}

export async function reports(_request, response) {
  const summary = await adminService.getReports();
  response.json({ success: true, data: { summary } });
}

export async function updateUserRole(request, response) {
  const user = await adminService.updateUserRole(
    request.params.id,
    request.body?.role,
    request.user.id,
  );
  response.json({ success: true, data: { user } });
}

export async function listOrders(_request, response) {
  const orders = await adminService.listOrders();
  response.json({ success: true, data: { orders } });
}

export async function updateOrderStatus(request, response) {
  const order = await adminService.updateOrderStatus(request.params.id, request.body?.status);
  response.json({ success: true, data: { order } });
}
