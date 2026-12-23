import app from "./app.js";
import { env } from "./config/env.js";

const startServer = async () => {
  try {
    const server = app.listen(env.PORT, () => {
      console.log(`Server running in ${env.NODE_ENV} mode on http://localhost:${env.PORT}`);
    });

    process.on("SIGTERM", () => {
      server.close(() => {
        console.log("Process terminated.");
      });
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
