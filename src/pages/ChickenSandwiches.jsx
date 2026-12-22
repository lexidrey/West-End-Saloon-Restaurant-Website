import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const chickenSandwiches = [
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Buffalo Chicken Sandwich",
    description:
      "Served with your choice of wing sauce, lettuce, and tomatoes on a Kaiser roll. Served with fresh-cut fries.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Chicken Sandwich",
    description:
      "Grilled chicken topped with lettuce, tomatoes, and mayo on a Kaiser roll. Served with fresh-cut fries.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "West End Chicken",
    description:
      "Grilled chicken topped with bacon, cheddar, and BBQ sauce. Served with fresh-cut fries.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Honey Mustard Chicken",
    description:
      "Grilled chicken topped with bacon, Swiss, and honey mustard. Served with fresh-cut fries.",
    price: "$12.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Chicken Cordon Bleu",
    description:
      "Grilled chicken topped with ham, Swiss, and honey mustard. Served with fresh-cut fries.",
    price: "$12.25",
  },
];

function ChickenSandwiches() {
  return (
    <div className="food-subcategory-menu">
      {chickenSandwiches.map((subcategory) => (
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

export default ChickenSandwiches;
