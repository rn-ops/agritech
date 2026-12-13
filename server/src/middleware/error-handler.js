export function errorHandler(error, _request, response, _next) {
  const status =
    error.code === 11000
      ? 409
      : error.status ||
        (error.name === "ValidationError" || error.name === "CastError" ? 400 : 500);
  if (status >= 500) {
    console.error(error);
  }
  const message = status >= 500 ? "Internal server error" : error.message;
  response.status(status).json({
    success: false,
    error: {
      message,
    },
  });
}
