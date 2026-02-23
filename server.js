require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const procurementRoutes = require("./routes/procurementRoutes");
const salesRoutes = require("./routes/salesRoutes");

const swaggerSpec = require("./swagger/swagger");


// ============================
// CONNECT DATABASE
// ============================
connectDB();


// ============================
// INIT APP
// ============================
const app = express();

app.use(express.json());


// ============================
// SWAGGER DOCS
// ============================
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// ============================
// ROUTES
// ============================
app.use("/users", userRoutes);
app.use("/procurement", procurementRoutes);
app.use("/sales", salesRoutes);


// ============================
// GLOBAL ERROR HANDLER (Optional but Good)
// ============================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});


// ============================
// START SERVER
// ============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});