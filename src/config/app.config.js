require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3000,
  corsOrigin: process.env.CORS_ORIGIN || "*",
  pagination: { defaultPageSize: 10, maxPageSize: 50 },
};
