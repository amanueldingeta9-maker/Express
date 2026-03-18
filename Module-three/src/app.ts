import express from "express";
import userRoutes from "./routes/userRoutes";
import { config } from "./config";

const app = express();
app.use(express.json());

app.use("/users", userRoutes);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});

export default app;
