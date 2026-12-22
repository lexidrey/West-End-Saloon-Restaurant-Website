import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const sandwiches = [
  {
    image: "/images/food-menu-items/panini.JPG",
    name: "Paninis",
    description: "Make any sandwich a panini.",
    price: "Varies",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Grilled Cheese",
    description: "Grilled cheese sandwich.",
    price: "$4.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Hot Ham 'N Cheese",
    description: "Served with chips.",
    price: "$10.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fried Fish",
    description: "Topped with lettuce, tomatoes, and tartar sauce.",
    price: "$7.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "BLT",
    description: "Topped with bacon, lettuce, tomatoes, and mayo.",
    price: "$7.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Club",
    description:
      "Thinly sliced ham or turkey with bacon, American cheese, lettuce, tomatoes, and mayo on your choice of toasted white or wheat bread. Served with chips and pickles.",
    price: "$9.75",
  },
];

function Sandwiches() {
  return (
    <div className="food-subcategory-menu">
      {sandwiches.map((subcategory) => (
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

export default Sandwiches;
