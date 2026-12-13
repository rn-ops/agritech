import "../src/config/load-env.js";
import bcrypt from "bcryptjs";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { validateEnvironment } from "../src/config/environment.js";
import Product from "../src/models/product.model.js";
import User from "../src/models/user.model.js";

const starterProducts = [
  {
    sku: "SEED-TOM-001",
    name: "Tomato Seeds",
    category: "Seeds",
    description: "Open-pollinated tomato seeds for home and field growing.",
    price: 4.5,
    stock: 100,
  },
  {
    sku: "SEED-MAI-001",
    name: "Sweet Corn Seeds",
    category: "Seeds",
    description: "Sweet corn seed packet for warm-season planting.",
    price: 6.25,
    stock: 80,
  },
  {
    sku: "TOOL-GLO-001",
    name: "Garden Gloves",
    category: "Tools",
    description: "Reusable work gloves for everyday farm tasks.",
    price: 12,
    stock: 35,
  },
  {
    sku: "SOIL-COM-001",
    name: "Organic Compost",
    category: "Soil care",
    description: "Compost for improving soil structure and organic matter.",
    price: 9.75,
    stock: 50,
  },
];

async function seed() {
  const { mongoUri } = validateEnvironment();
  await connectDatabase(mongoUri);
  try {
    for (const product of starterProducts) {
      await Product.updateOne(
        { sku: product.sku },
        { $setOnInsert: product },
        { upsert: true },
      );
    }

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (Boolean(email) !== Boolean(password)) {
      throw new Error("Set both ADMIN_EMAIL and ADMIN_PASSWORD to seed an admin account");
    }
    if (email) {
      if (password.length < 12 || Buffer.byteLength(password, "utf8") > 72) {
        throw new Error("ADMIN_PASSWORD must be 12-72 bytes long");
      }
      const existing = await User.findOne({ email });
      if (existing && existing.role !== "admin") {
        throw new Error("ADMIN_EMAIL already belongs to a non-admin account");
      }
      if (!existing) {
        const passwordHash = await bcrypt.hash(password, 12);
        await User.create({ name: "Agritech Administrator", email, passwordHash, role: "admin" });
      }
      console.log(`Admin account ready for ${email}`);
    } else {
      console.log("No admin account requested; set ADMIN_EMAIL and ADMIN_PASSWORD to create one.");
    }
    console.log("Starter products are ready.");
  } finally {
    await disconnectDatabase();
  }
}

seed().catch((error) => {
  console.error(`Unable to seed Agritech: ${error.message}`);
  process.exitCode = 1;
});
