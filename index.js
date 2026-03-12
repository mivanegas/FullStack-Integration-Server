const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const userRoutes = require("./src/routes/user.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
  }),
);
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("", userRoutes);

app.get("/", (req, res) => {
  res.send("Full stack app integration");
});

mongoose.connect(process.env.MONGODB_URL).then(() => {
  const PORT = process.env.PORT;
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
