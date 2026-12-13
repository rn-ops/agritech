import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

export async function connectDatabase(uri) {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log("Connected to MongoDB");
  } catch (error) {
    throw new Error(
      `MongoDB connection failed (${error.name}). Check MONGODB_URI and network access.`,
      { cause: error },
    );
  }
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
