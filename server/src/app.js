import express from "express";
import cors from "cors";
import deckRouter from "./decks/deck.router.js";
import userRouter from "./users/user.router.js";
import userProgressRouter from "./usersProgress/userProgress.router.js";
import generalRouter from "./general/general.router.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.resolve(__dirname, "../../client/dist");

// Create an express server
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/decks", deckRouter);
app.use("/api/user-progress", userProgressRouter);
app.use("/api/general", generalRouter);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(clientDist));

  // SPA fallback for GET requests that are not API routes and don't accept only JSON
  app.get(/^(?!\/api).*/, (req, res, next) => {
    if (req.method !== "GET") return next();
    res.sendFile(path.join(clientDist, "index.html"), (err) => {
      if (err) next(err);
    });
  });
}


app.use(notFound);
app.use(errorHandler);

export default app;
