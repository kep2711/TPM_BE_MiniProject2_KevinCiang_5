const AppError = require("../utils/AppError");

const blank = (v) => typeof v !== "string" || v.trim() === "";
const fail = (errors) => new AppError(400, "Validasi gagal", errors);

function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return next(new AppError(400, "ID harus bilangan bulat positif"));
  }
  req.params.id = id;
  next();
}

const validateCategory =
  (partial = false) =>
  (req, res, next) => {
    const { name, description } = req.body;
    const errors = [];

    if ((!partial || name !== undefined) && blank(name))
      errors.push("name wajib diisi (string)");
    if (description != null && typeof description !== "string")
      errors.push("description harus string");
    if (partial && Object.keys(req.body).length === 0)
      errors.push("body tidak boleh kosong");

    errors.length ? next(fail(errors)) : next();
  };

const validateItem =
  (partial = false) =>
  (req, res, next) => {
    const { name, description, price, imageUrl, isAvailable, categoryId } =
      req.body;
    const errors = [];
    const need = (field) => !partial || req.body[field] !== undefined;

    if (need("name") && blank(name)) errors.push("name wajib diisi (string)");
    if (need("price") && !(Number.isInteger(price) && price >= 0))
      errors.push("price harus bilangan bulat >= 0");
    if (
      need("categoryId") &&
      !(Number.isInteger(categoryId) && categoryId >= 1)
    )
      errors.push("categoryId harus bilangan bulat >= 1");
    if (description != null && typeof description !== "string")
      errors.push("description harus string");
    if (imageUrl != null && typeof imageUrl !== "string")
      errors.push("imageUrl harus string");
    if (isAvailable !== undefined && typeof isAvailable !== "boolean")
      errors.push("isAvailable harus boolean");
    if (partial && Object.keys(req.body).length === 0)
      errors.push("body tidak boleh kosong");

    errors.length ? next(fail(errors)) : next();
  };

module.exports = { validateId, validateCategory, validateItem };
