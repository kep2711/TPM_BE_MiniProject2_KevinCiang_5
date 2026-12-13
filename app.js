const express = require("express");
const cors = require("cors");
const config = require("./src/config/app.config");
const routes = require("./src/routes");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");
const app = express();
app.use((req, res, next) => {
  req.body = req.body || {}; 
  next();
});
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
