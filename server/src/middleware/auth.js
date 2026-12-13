import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";
import { asyncHandler } from "../utils/async-handler.js";

export const requireAuth = asyncHandler(async (request, _response, next) => {
  const authorization = request.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) {
    throw new AppError(401, "A valid bearer token is required");
  }

  let claims;
  try {
    claims = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError(401, "The access token is invalid or expired");
  }

  const user = await User.findById(claims.sub).select("name email role");
  if (!user) {
    throw new AppError(401, "The account for this token no longer exists");
  }

  request.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
  next();
});

export function requireRole(...roles) {
  return (request, _response, next) => {
    if (!request.user || !roles.includes(request.user.role)) {
      return next(new AppError(403, "You do not have permission to perform this action"));
    }
    return next();
  };
}
