import Crop from "../models/crop.model.js";
import Farm from "../models/farm.model.js";
import { AppError } from "../utils/app-error.js";
import { allowedFields, positiveNumber, requiredText, validId } from "../utils/validation.js";

const farmFields = ["farmName", "location", "size", "sizeUnit"];
const cropFields = ["cropName", "cropType", "sowingDate", "expectedHarvestDate", "status"];

function ownerFilter(user) {
  return user.role === "admin" ? {} : { owner: user.id };
}

function farmInput(input, partial = false) {
  const data = allowedFields(input || {}, farmFields);
  if (!partial || Object.hasOwn(data, "farmName")) {
    data.farmName = requiredText(data.farmName, "Farm name", 100);
  }
  if (!partial || Object.hasOwn(data, "location")) {
    data.location = requiredText(data.location, "Location", 200);
  }
  if (!partial || Object.hasOwn(data, "size")) {
    data.size = positiveNumber(data.size, "Farm size", { allowZero: true });
  }
  if (Object.hasOwn(data, "sizeUnit") && !["acres", "hectares"].includes(data.sizeUnit)) {
    throw new AppError(400, "Size unit must be acres or hectares");
  }
  if (!Object.keys(data).length) {
    throw new AppError(400, "Provide at least one farm field to update");
  }
  return data;
}

function cropInput(input, partial = false) {
  const data = allowedFields(input || {}, cropFields);
  if (!partial || Object.hasOwn(data, "cropName")) {
    data.cropName = requiredText(data.cropName, "Crop name", 100);
  }
  if (Object.hasOwn(data, "cropType")) {
    if (typeof data.cropType !== "string" || data.cropType.length > 100) {
      throw new AppError(400, "Crop type must be at most 100 characters");
    }
    data.cropType = data.cropType.trim();
  }
  for (const dateField of ["sowingDate", "expectedHarvestDate"]) {
    if (Object.hasOwn(data, dateField) && data[dateField] !== "") {
      const date = new Date(data[dateField]);
      if (Number.isNaN(date.getTime())) {
        throw new AppError(400, `${dateField} must be a valid date`);
      }
      data[dateField] = date;
    } else if (data[dateField] === "") {
      data[dateField] = undefined;
    }
  }
  if (
    Object.hasOwn(data, "status") &&
    !["planned", "growing", "harvested"].includes(data.status)
  ) {
    throw new AppError(400, "Crop status must be planned, growing, or harvested");
  }
  if (!Object.keys(data).length) {
    throw new AppError(400, "Provide at least one crop field to update");
  }
  return data;
}

async function findFarm(id, user) {
  const farm = await Farm.findOne({ _id: validId(id, "Farm id"), ...ownerFilter(user) });
  if (!farm) {
    throw new AppError(404, "Farm not found");
  }
  return farm;
}

export async function listFarms(user) {
  return Farm.find(ownerFilter(user)).sort({ createdAt: -1 }).lean();
}

export async function createFarm(input, user) {
  const data = farmInput(input);
  return Farm.create({ ...data, owner: user.id });
}

export async function updateFarm(id, input, user) {
  const data = farmInput(input, true);
  const farm = await Farm.findOneAndUpdate(
    { _id: validId(id, "Farm id"), ...ownerFilter(user) },
    { $set: data },
    { new: true, runValidators: true },
  );
  if (!farm) {
    throw new AppError(404, "Farm not found");
  }
  return farm;
}

export async function deleteFarm(id, user) {
  const farm = await findFarm(id, user);
  await farm.deleteOne();
  await Crop.deleteMany({ farm: farm._id });
}

export async function listCrops(farmId, user) {
  const farm = await findFarm(farmId, user);
  return Crop.find({ farm: farm._id }).sort({ createdAt: -1 }).lean();
}

export async function createCrop(farmId, input, user) {
  const farm = await findFarm(farmId, user);
  return Crop.create({ ...cropInput(input), farm: farm._id });
}

export async function updateCrop(id, input, user) {
  const data = cropInput(input, true);
  const cropId = validId(id, "Crop id");
  const crop = await Crop.findById(cropId).select("farm");
  if (!crop) {
    throw new AppError(404, "Crop not found");
  }
  await findFarm(crop.farm.toString(), user);
  return Crop.findByIdAndUpdate(cropId, { $set: data }, { new: true, runValidators: true });
}

export async function deleteCrop(id, user) {
  const cropId = validId(id, "Crop id");
  const crop = await Crop.findById(cropId).select("farm");
  if (!crop) {
    throw new AppError(404, "Crop not found");
  }
  await findFarm(crop.farm.toString(), user);
  await crop.deleteOne();
}
