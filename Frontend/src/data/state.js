const allMenu = [
  {
    id: 1,
    name: "Americano",
    description: "Espresso diluted with hot water",
    price: 18000,
    image_url: "https://images.unsplash.com/photo-1551030173-122aabc4489c",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso with steamed milk",
    price: 25000,
    image_url: "https://images.unsplash.com/photo-1534778101976-62847782c213",
  },
  {
    id: 3,
    name: "Cheesecake",
    description: "New York style cheesecake",
    price: 30000,
    image_url: "https://images.unsplash.com/photo-1545396635-011a9a6a5650",
  },
];

export const getAllMenu = () => {
  return [...allMenu];
};

export const searchMenu = (keyword) => {
  const search = keyword.toLowerCase().trim();
  return allMenu.filter((item) => {
    return (
      item.name.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search)
    );
  });
};
