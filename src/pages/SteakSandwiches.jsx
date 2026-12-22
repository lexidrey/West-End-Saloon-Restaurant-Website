import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const steakSandwiches = [
  {
    image: "/images/food-menu-items/black-diamond-steak-sandwich.JPG",
    name: "Black Diamond Steak Sandwich",
    description:
      "Served with grilled mushrooms, onions, and green peppers. Served with fresh-cut fries. Add cheese for $1.00. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$17.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Steak Sandwich",
    description:
      "Served with sauce, pickles, and onions. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$9.00",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Cheesesteak",
    description:
      "Served with sauce, pickles, and onions. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$9.75",
  },
  {
    image: "/images/food-menu-items/california-cheesesteak.jpg",
    name: "California Cheesesteak",
    description:
      "Topped with lettuce, tomatoes, mayo, sauce, and onions. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$10.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Grilled Chicken Cheesesteak",
    description:
      "Served with fries. Served with sauce, pickles, and onions. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/chicken-cheesesteak.jpg",
    name: "Chicken Cheesesteak",
    description:
      "Served with sauce, pickles, and onions. Add mushrooms, jalapeños, or banana peppers for $0.50.",
    price: "$9.00",
  },
];

function SteakSandwiches() {
  return (
    <div className="food-subcategory-menu">
      {steakSandwiches.map((subcategory) => (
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

export default SteakSandwiches;
