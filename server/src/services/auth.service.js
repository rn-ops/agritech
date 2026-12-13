import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";
import { requiredText } from "../utils/validation.js";

function accessToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

function inputRecord(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AppError(400, "Request body must be a JSON object");
  }
  return input;
}

export async function register(input = {}) {
  input = inputRecord(input);
  const name = requiredText(input.name, "Name", 80);
  const email = requiredText(input.email, "Email", 254).toLowerCase();
  const password = input.password;
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    throw new AppError(400, "Password must be 8-72 bytes long");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError(400, "Enter a valid email address");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash, role: "farmer" });
  return { token: accessToken(user), user: publicUser(user) };
}

export async function login(input = {}) {
  input = inputRecord(input);
  const email = requiredText(input.email, "Email", 254).toLowerCase();
  if (typeof input.password !== "string" || !input.password) {
    throw new AppError(400, "Password is required");
  }

  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new AppError(401, "Email or password is incorrect");
  }

  return { token: accessToken(user), user: publicUser(user) };
}
