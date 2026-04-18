const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: "./config/config.env" });

const app = express();

app.use(cors());
app.use(express.json());

const productsRoutes = require("./routes/products");
const usersRoutes = require("./routes/users");
const errorHandler = require("./middlewares/errorHandler");

app.use("/api/products", productsRoutes);
app.use("/api/users", usersRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiZW1haWwiOiJhZG1pbkBnbWFpbC5jb20iLCJpYXQiOjE3NzQ3NzU5MjcsImV4cCI6MTc3NDg2MjMyN30.JitbAxDvidCEONHzWyttSAScETYFCKOtmRUy_kN8hdw

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Miwicm9sZSI6ImFkbWluIiwiZW1haWwiOiJtb2hkQGdtYWlsLmNvbSIsImlhdCI6MTc3NDc3NjQ2NCwiZXhwIjoxNzc0ODYyODY0fQ.ZaIuoQ_xYvkOUkZoGmUx-Nn220KCy0qNdpxKjc51GoE