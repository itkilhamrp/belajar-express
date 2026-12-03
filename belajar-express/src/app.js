const express = require("express");
const mahasiswaRoutes = require("./routes/mahasiswa.routes");
const loggerMiddleware = require("./middlewares/logger.middleware");
const { notFoundHandler, errorHandler } = require("./middlewares/error.middleware");

const app = express();

// Middleware bawaan Express untuk membaca body berformat JSON
app.use(express.json());

// Middleware pencatat setiap request yang masuk
app.use(loggerMiddleware);

// Route dasar (Praktik 1)
app.get("/", (req, res) => {
  res.status(200).send("Halo, Mahasiswa!");
});

// Route REST API Mahasiswa (Praktik 2 + Tugas PUT & DELETE)
app.use("/mahasiswa", mahasiswaRoutes);

// Penanganan endpoint tidak ditemukan (404) & error global (400/500)
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
