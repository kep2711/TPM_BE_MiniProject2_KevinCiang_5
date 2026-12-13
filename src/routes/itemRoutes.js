const router = require("express").Router();
const c = require("../controllers/itemController");
const { validateId, validateItem } = require("../middlewares/validator");

router.get("/", c.getItems);
router.get("/:id", validateId, c.getItemById);
router.post("/", validateItem(false), c.createItem);
router.put("/:id", validateId, validateItem(false), c.updateItem);
router.patch("/:id", validateId, validateItem(true), c.updateItem);
router.delete("/:id", validateId, c.deleteItem);

module.exports = router;
