import express from "express";
import cors from "cors";
import { createYoga } from "graphql-yoga";
import { schema } from "./graphql";
import { env } from "./config/env";

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    })
  );

  app.use(express.json());

  const yoga = createYoga({
    schema,
    graphqlEndpoint: "/graphql",
  });

  app.use("/graphql", yoga);

  app.get("/", (_req, res) => {
    res.json({
      message: "Store server is running",
    });
  });

  return app;
};
