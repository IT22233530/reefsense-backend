const express = require("express");
const multer = require("multer");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const upload = multer();

// Health check
app.get("/", (req, res) => {
  res.json({ message: "ReefSense Node Backend Running" });
});



app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});