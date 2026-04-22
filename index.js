const express = require("express");
const cors = require("cors");
const app = express();

const productRoutes = require("./routes/productRoutes");
const pool = require("./db");

app.use(cors());
app.use(express.json());

// DEBUG DATABASE (WAJIB BIAR TAU CONNECT KE MANA)
pool.query("SELECT current_database()", (err, res) => {
  if (err) {
    console.log("ERROR DB:", err);
  } else {
    console.log("DATABASE AKTIF:", res.rows[0].current_database);
  }
});

// ROUTE TEST
app.get("/", (req, res) => {
  res.send("API Marketplace Running 🔥");
});

// ROUTES
app.use("/api", productRoutes);

// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});