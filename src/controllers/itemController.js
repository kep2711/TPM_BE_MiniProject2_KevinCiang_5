const prisma = require("../utils/prismaClient");
const AppError = require("../utils/AppError");
const { success } = require("../utils/response");
const { parsePaging, buildMetadata } = require("../utils/pagination");

const SORT_FIELDS = ["name", "price", "createdAt"];
const FIELDS = [
  "name",
  "description",
  "price",
  "imageUrl",
  "isAvailable",
  "categoryId",
];

const pick = (body) =>
  Object.fromEntries(
    FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]),
  );

async function ensureCategory(categoryId) {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!category)
    throw new AppError(400, `Kategori dengan id ${categoryId} tidak ditemukan`);
}

exports.getItems = async (req, res, next) => {
  try {
    const { search, categoryId, sortBy, sortOrder } = req.query;
    const { page, pageSize, skip } = parsePaging(req.query);

    if (
      categoryId !== undefined &&
      !(Number.isInteger(Number(categoryId)) && Number(categoryId) >= 1)
    ) {
      throw new AppError(400, "categoryId harus bilangan bulat positif");
    }

    const where = {
      ...(search && {
        OR: [
          { name: { contains: search } },
          { description: { contains: search } },
        ],
      }),
      ...(categoryId && { categoryId: Number(categoryId) }),
    };
    const orderBy = {
      [SORT_FIELDS.includes(sortBy) ? sortBy : "name"]:
        sortOrder === "desc" ? "desc" : "asc",
    };

    const [items, total] = await Promise.all([
      prisma.item.findMany({
        where,
        orderBy,
        skip,
        take: pageSize,
        include: { category: true },
      }),
      prisma.item.count({ where }),
    ]);

    success(
      res,
      items,
      "Daftar item",
      200,
      buildMetadata(total, page, pageSize),
    );
  } catch (err) {
    next(err);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });
    if (!item) throw new AppError(404, "Item tidak ditemukan");
    success(res, item, "Detail item");
  } catch (err) {
    next(err);
  }
};

exports.createItem = async (req, res, next) => {
  try {
    await ensureCategory(req.body.categoryId);
    const item = await prisma.item.create({
      data: { ...pick(req.body), name: req.body.name.trim() },
      include: { category: true },
    });
    success(res, item, "Item berhasil dibuat", 201);
  } catch (err) {
    next(err);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    if (req.body.categoryId !== undefined)
      await ensureCategory(req.body.categoryId);
    const data = pick(req.body);
    if (data.name) data.name = data.name.trim();

    const item = await prisma.item.update({
      where: { id: req.params.id },
      data,
      include: { category: true },
    });
    success(res, item, "Item berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    await prisma.item.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
