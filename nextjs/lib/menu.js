export const products = [
  {
    id: "pistache",
    name: "Pistache & chocolat",
    type: "sucré",
    price: 29,
    filling: "Crème de pistache, chocolat noir et éclats de pistache.",
    photoPosition: "50% 53%",
  },
  {
    id: "tiramisu",
    name: "Croissant Tiramisu",
    type: "sucré",
    price: 28,
    filling: "Crème mascarpone au café et voile de cacao.",
    photoPosition: "50% 52%",
  },
  {
    id: "fruits-rouges",
    name: "Fruits rouges & vanille",
    type: "sucré",
    price: 27,
    filling: "Chantilly à la vanille, framboises et myrtilles.",
    photoPosition: "50% 44%",
  },
  {
    id: "crookie",
    name: "Le Crookie",
    type: "sucré",
    price: 25,
    filling: "Pâte à cookie fondante et pépites de chocolat.",
    photoPosition: "50% 47%",
  },
  {
    id: "chocolat",
    name: "Double Chocolat",
    type: "sucré",
    price: 24,
    filling: "Ganache au chocolat noir et généreuses pépites.",
    photoPosition: "50% 65%",
  },
  {
    id: "brunch",
    name: "Croissant Brunch",
    type: "salé",
    price: 32,
    filling: "Œufs brouillés, fromage fondant, dinde fumée et jeunes pousses.",
    photoPosition: "50% 57%",
  },
];

export const box = {
  id: "coffret",
  name: "Coffret Découverte",
  price: products.reduce((total, product) => total + product.price, 0),
};

export const orderItems = [...products, box];
