import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const soupAndSalad = [
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Chef Salad",
    description: "Turkey, ham, and cheese on our house salad.",
    price: "$11.25",
  },
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Bangin' Buffalo Salad",
    description:
      "Crispy chicken bites tossed in your favorite wing sauce on our house salad.",
    price: "$11.50",
  },
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Saloon Salad",
    description:
      "Lettuce, tomatoes, green peppers, onions, croutons, and Parmesan.",
    price: "$6.25",
  },
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Saloon Salad with Grilled Chicken",
    description:
      "Lettuce, tomatoes, green peppers, onions, croutons, and Parmesan, topped with grilled chicken.",
    price: "$10.95",
  },
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Saloon Salad with Grilled Shrimp",
    description:
      "Lettuce, tomatoes, green peppers, onions, croutons, and Parmesan, topped with grilled shrimp.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/shrimp-salad-cropped.jpeg",
    name: "Side Salad",
    description:
      "A side salad with lettuce, tomatoes, green peppers, onions, croutons, and Parmesan.",
    price: "$4.95",
  },
  {
    image: "/images/food-menu-items/french-onion-soup-cropped.JPG",
    name: "Crock of Onion Soup",
    description: "A crock of onion soup.",
    price: "$5.95",
  },
  {
    image: "/images/food-menu-items/shrimp-bisque-soup-cropped-2.jpg",
    name: "Soup of the Day",
    description: "Cup or bowl available.",
    price: "Ask for Today's Price",
  },
];

function SoupAndSalad() {
  return (
    <div className="food-subcategory-menu">
      {soupAndSalad.map((subcategory) => (
        <MenuItem
          image={subcategory.image}
          name={subcategory.name}
          description={subcategory.description}
          price={subcategory.price}
        />
      ))}
    </div>
  );
}

export default SoupAndSalad;
