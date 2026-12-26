import express from "express";
import cors from "cors";
import deckRouter from "./decks/deck.router.js";
import userRouter from "./users/user.router.js";
import userProgressRouter from "./usersProgress/userProgress.router.js";
import generalRouter from "./general/general.router.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, '../../client/dist');

// Create an express server
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/decks", deckRouter);
app.use("/api/user-progress", userProgressRouter);
app.use("/api/general", generalRouter);

if (process.env.NODE_ENV === "production") {
  app.use(
    express.static(new URL("../../client/dist", import.meta.url).pathname),
  );

  // Redirect *file requests to client, but skip /api
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

export default app;
