import "./config/load-env.js";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { validateEnvironment } from "./config/environment.js";

async function startServer() {
  const { port, mongoUri } = validateEnvironment();
  await connectDatabase(mongoUri);

  app.listen(port, () => {
    console.log(`Agritech API listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error(`Unable to start Agritech API: ${error.message}`);
  process.exitCode = 1;
});
