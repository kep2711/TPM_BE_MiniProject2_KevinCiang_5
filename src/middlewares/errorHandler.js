const AppError = require("../utils/AppError");

const notFound = (req, res, next) =>
  next(
    new AppError(
      404,
      `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`,
    ),
  );

const errorHandler = (err, req, res, next) => {
  let {
    status = 500,
    message = "Terjadi kesalahan pada server",
    details,
  } = err;

  if (err.code === "P2025") {
    status = 404;
    message = "Data tidak ditemukan";
  } else if (err.code === "P2002") {
    status = 409;
    message = "Data duplikat, nilai harus unik";
  } else if (err.code === "P2003") {
    status = 409;
    message = "Data masih berelasi dengan data lain atau relasi tidak valid";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Format JSON tidak valid";
  }

  if (status >= 500) {
    console.error(err);
    message = "Terjadi kesalahan pada server";
  }

  res.status(status).json({
    success: false,
    message,
    ...(details && { errors: details }),
  });
};

module.exports = { notFound, errorHandler };
