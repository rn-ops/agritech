import * as productService from "../services/product.service.js";

export async function listProducts(request, response) {
  const products = await productService.listProducts(request.user?.role === "admin");
  response.json({ success: true, data: { products } });
}

export async function createProduct(request, response) {
  const product = await productService.createProduct(request.body);
  response.status(201).json({ success: true, data: { product } });
}

export async function updateProduct(request, response) {
  const product = await productService.updateProduct(request.params.id, request.body);
  response.json({ success: true, data: { product } });
}

export async function deactivateProduct(request, response) {
  await productService.deactivateProduct(request.params.id);
  response.status(204).end();
}
