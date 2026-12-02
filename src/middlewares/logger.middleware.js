/**
 * Middleware pencatat aktivitas request yang masuk ke server.
 * Dinonaktifkan saat NODE_ENV === "test" agar output pengujian tetap bersih.
 */
function loggerMiddleware(req, res, next) {
  if (process.env.NODE_ENV === "test") {
    return next();
  }

  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });

  return next();
}

module.exports = loggerMiddleware;
