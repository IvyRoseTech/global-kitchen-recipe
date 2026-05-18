const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong on the server";

  // Invalid MongoDB ID format e.g. /recipes/notanid
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ID format: ${err.value}`;
  }

  // Schema validation failed e.g. missing required field
  if (err.name === "ValidationError") {
    statusCode = 400;
    const errors = Object.values(err.errors).map((el) => el.message);
    message = `Validation failed: ${errors.join(". ")}`;
  }

  // Duplicate key error
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue)[0];
    message = `A recipe with this ${field} already exists`;
  }

  res.status(statusCode).json({
    status: "error",
    message,
  });
};

module.exports = errorHandler;