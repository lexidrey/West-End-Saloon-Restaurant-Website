import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const saloonBurgers = [
  {
    image: "/images/food-menu-items/west-end-burger-2-cropped.jpeg",
    name: "Mushroom Cheeseburger",
    description: "Mushroom cheeseburger.",
    price: "$9.50",
  },
  {
    image: "/images/food-menu-items/bacon-cheeseburger.JPG",
    name: "Bacon Cheeseburger",
    description: "Bacon cheeseburger.",
    price: "$9.50",
  },
  {
    image: "/images/food-menu-items/cheeseburger.JPG",
    name: "Hamburger",
    description: "Add cheese for $0.50.",
    price: "$8.75",
  },
  {
    image: "/images/food-menu-items/west-end-burger-2-cropped.jpeg",
    name: "The Beast Burger",
    description: "Bison, buffalo, and boar burger mixture. Served with fries.",
    price: "$16.95",
  },
  {
    image: "/images/food-menu-items/west-end-burger-2-cropped.jpeg",
    name: "California Burger",
    description:
      "Topped with lettuce, tomatoes, onions, and mayo. Add cheese for $0.50.",
    price: "$9.00",
  },
  {
    image: "/images/food-menu-items/west-end-burger-2-cropped.jpeg",
    name: "Pizza Burger",
    description: "Topped with mozzarella, red sauce, garlic, and oregano.",
    price: "$9.00",
  },
  {
    image: "/images/food-menu-items/west-end-burger-cropped.jpg",
    name: "West End Burger",
    description: "Topped with bacon, Monterey Jack, cheddar, and BBQ sauce.",
    price: "$9.50",
  },
];

function SaloonBurgers() {
  return (
    <div className="food-subcategory-menu">
      {saloonBurgers.map((subcategory) => (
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

export default SaloonBurgers;
