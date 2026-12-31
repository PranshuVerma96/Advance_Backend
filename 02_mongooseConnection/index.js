import dotenv from "dotenv";
dotenv.config();
import express from "express";
import dns, { setServers } from "dns";
import connectDB from "./config/db.js";
import userRounter from "./routes/user.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;
setServers(["1.1.1.1", "8.8.8.8"]);

// middle ware
app.use(express.json());

app.use("/", userRounter);

app.listen(PORT, () => {
  connectDB();
  console.log(`server started successfully ${PORT}`);
});
