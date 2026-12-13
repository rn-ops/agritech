export function validateEnvironment(environment = process.env) {
  if (!environment.MONGODB_URI) {
    throw new Error("MONGODB_URI is required");
  }

  if (!environment.JWT_SECRET || environment.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters");
  }

  const port = Number(environment.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  return {
    mongoUri: environment.MONGODB_URI,
    port,
  };
}
