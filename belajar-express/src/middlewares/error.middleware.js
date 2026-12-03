/**
 * Middleware untuk menangani endpoint yang tidak terdaftar (404 Not Found).
 */
function notFoundHandler(req, res) {
  return res.status(404).json({
    status: "gagal",
    pesan: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
}

/**
 * Middleware penanganan error global:
 * - 400 Bad Request jika body JSON tidak valid (malformed JSON).
 * - 500 Internal Server Error untuk kesalahan tak terduga di sisi server.
 */
function errorHandler(err, req, res, next) {
  if (err && (err.type === "entity.parse.failed" || (err instanceof SyntaxError && err.status === 400))) {
    return res.status(400).json({
      status: "gagal",
      pesan: "Format JSON pada body request tidak valid",
    });
  }

  if (process.env.NODE_ENV !== "test") {
    console.error("[Server Error]", err);
  }

  return res.status(500).json({
    status: "gagal",
    pesan: "Terjadi kesalahan internal pada server",
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
