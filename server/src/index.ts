import { createApp } from "./app";
import { connectToDatabase } from "./db/mongoose";
import { env } from "./config/env";

const startServer = async () => {
  await connectToDatabase();

  const app = createApp();

  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
    console.log(`🧠 GraphQL ready at http://localhost:${env.PORT}/graphql`);
  });
};

startServer();
