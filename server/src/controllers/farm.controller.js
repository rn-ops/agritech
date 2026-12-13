import * as farmService from "../services/farm.service.js";

export async function listFarms(request, response) {
  const farms = await farmService.listFarms(request.user);
  response.json({ success: true, data: { farms } });
}

export async function createFarm(request, response) {
  const farm = await farmService.createFarm(request.body, request.user);
  response.status(201).json({ success: true, data: { farm } });
}

export async function updateFarm(request, response) {
  const farm = await farmService.updateFarm(request.params.id, request.body, request.user);
  response.json({ success: true, data: { farm } });
}

export async function deleteFarm(request, response) {
  await farmService.deleteFarm(request.params.id, request.user);
  response.status(204).end();
}

export async function listCrops(request, response) {
  const crops = await farmService.listCrops(request.params.farmId, request.user);
  response.json({ success: true, data: { crops } });
}

export async function createCrop(request, response) {
  const crop = await farmService.createCrop(request.params.farmId, request.body, request.user);
  response.status(201).json({ success: true, data: { crop } });
}

export async function updateCrop(request, response) {
  const crop = await farmService.updateCrop(request.params.id, request.body, request.user);
  response.json({ success: true, data: { crop } });
}

export async function deleteCrop(request, response) {
  await farmService.deleteCrop(request.params.id, request.user);
  response.status(204).end();
}
