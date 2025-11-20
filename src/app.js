const express = require("express");
const app = express();

app.use(express.json());

// routes
const userRoutes = require("./routes/user.routes");
app.use("/users", userRoutes);

app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

module.exports = app;
