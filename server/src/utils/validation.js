import mongoose from "mongoose";
import { AppError } from "./app-error.js";

export function requiredText(value, field, maxLength = 200) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
    throw new AppError(400, `${field} is required and must be at most ${maxLength} characters`);
  }
  return value.trim();
}

export function positiveNumber(value, field, { allowZero = false, integer = false } = {}) {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    (typeof value === "string" && !value.trim())
  ) {
    throw new AppError(400, `${field} must be a valid ${integer ? "integer" : "number"}`);
  }
  const number = Number(value);
  if (
    !Number.isFinite(number) ||
    (allowZero ? number < 0 : number <= 0) ||
    (integer && !Number.isInteger(number))
  ) {
    throw new AppError(400, `${field} must be a valid ${integer ? "integer" : "number"}`);
  }
  return number;
}

export function validId(value, field = "id") {
  if (typeof value !== "string" || !/^[a-f\d]{24}$/i.test(value)) {
    throw new AppError(400, `${field} must be a valid identifier`);
  }
  return new mongoose.Types.ObjectId(value);
}

export function allowedFields(input, fields) {
  const output = {};
  for (const field of fields) {
    if (Object.hasOwn(input, field)) {
      output[field] = input[field];
    }
  }
  return output;
}
