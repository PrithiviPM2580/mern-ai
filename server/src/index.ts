import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectToDatabase } from "./config/db.config";
import chatRouter from "./routes/message.route";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

//Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

app.use("/api/chat", chatRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
  },
);

const startServer = async () => {
  await connectToDatabase();

  // Start the server
  app.listen(PORT, () => {
    console.log(`Server is running in https://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Error starting the server:", error);
  process.exit(1);
});
