import * as authService from "../services/auth.service.js";

export async function register(request, response) {
  const result = await authService.register(request.body);
  response.status(201).json({ success: true, data: result });
}

export async function login(request, response) {
  const result = await authService.login(request.body);
  response.json({ success: true, data: result });
}

export function currentUser(request, response) {
  response.json({ success: true, data: { user: request.user } });
}
