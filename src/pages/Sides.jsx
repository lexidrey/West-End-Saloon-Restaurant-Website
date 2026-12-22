import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const sides = [
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Mashed Potato",
    description: "Mashed potato.",
    price: "$1.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Baked Potato",
    description: "Baked potato.",
    price: "$1.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Coleslaw",
    description: "Coleslaw.",
    price: "$1.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Applesauce",
    description: "Applesauce.",
    price: "$1.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Green Beans",
    description: "Green beans.",
    price: "$2.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Corn",
    description: "Corn.",
    price: "$2.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Broccoli",
    description: "Broccoli.",
    price: "$2.95",
  },
  {
    image: "/images/food-menu-items/green-beans.jpg",
    name: "Beer Cheese",
    description: "Beer cheese.",
    price: "$2.50",
  },
];

function Sides() {
  return (
    <div className="food-subcategory-menu">
      {sides.map((subcategory) => (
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

export default Sides;
