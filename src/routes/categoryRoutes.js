const router = require("express").Router();
const c = require("../controllers/categoryController");
const { validateId, validateCategory } = require("../middlewares/validator");

router.get("/", c.getCategories);
router.get("/:id", validateId, c.getCategoryById);
router.post("/", validateCategory(false), c.createCategory);
router.put("/:id", validateId, validateCategory(false), c.updateCategory);
router.patch("/:id", validateId, validateCategory(true), c.updateCategory);
router.delete("/:id", validateId, c.deleteCategory);

module.exports = router;
