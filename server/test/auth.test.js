import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import test from "node:test";
import User from "../src/models/user.model.js";
import { register } from "../src/services/auth.service.js";

test("public registration always creates a farmer and returns no password hash", async () => {
  const previousSecret = process.env.JWT_SECRET;
  const originalCreate = User.create;
  let createdUser;
  process.env.JWT_SECRET = "test-secret-with-more-than-32-characters";
  User.create = async (values) => {
    createdUser = values;
    return { ...values, id: "0123456789abcdef01234567" };
  };

  try {
    const result = await register({
      name: "Test Farmer",
      email: "Farmer@example.com",
      password: "safe-password-123",
      role: "admin",
    });

    assert.equal(createdUser.role, "farmer");
    assert.equal(createdUser.email, "farmer@example.com");
    assert.equal(await bcrypt.compare("safe-password-123", createdUser.passwordHash), true);
    assert.equal(Object.hasOwn(result.user, "passwordHash"), false);
    assert.equal(jwt.verify(result.token, process.env.JWT_SECRET).role, "farmer");
  } finally {
    User.create = originalCreate;
    if (previousSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousSecret;
    }
  }
});
