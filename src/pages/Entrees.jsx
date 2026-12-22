import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const entrees = [
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Shrimp in a Basket",
    description: "Served with fresh-cut fries and coleslaw.",
    price: "$11.50",
  },
  {
    image: "/images/food-menu-items/crab-cakes-cropped.jpg",
    name: "Crab Cakes",
    description: "Two crab cakes served with fresh-cut fries and coleslaw.",
    price: "$18.50",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fish 'N Chips",
    description: "Battered cod served with fresh-cut fries and coleslaw.",
    price: "$14.25",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Tacos",
    description:
      "Ground beef or seasoned chicken tacos with choice of mild, medium or hot salsa, green lettuce, tomatoes and cheddar in a crispy taco shell. Sour cream available for $0.75.",
    price: "$6.50",
  },
  {
    image: "/images/food-menu-items/broiled-haddock.jpg",
    name: "Broiled Haddock",
    description: "Served with potato and vegetable.",
    price: "$14.95",
  },
  {
    image: "/images/food-menu-items/broiled-haddock.jpg",
    name: "Yuengling Battered Haddock",
    description: "Beer battered haddock served with fries.",
    price: "$16.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Chicken Tenders",
    description: "Served with fresh-cut fries and coleslaw.",
    price: "$12.50",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Honey Dipped Chicken",
    description: "Four pieces served with fresh-cut fries and coleslaw.",
    price: "$16.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Black Diamond Steak",
    description: "Served with fries and choice of side.",
    price: "$18.75",
  },
  {
    image: "/images/food-menu-items/penne-alfredo-cropped.JPG",
    name: "Penne Alfredo",
    description:
      "Served with a side salad. Penne tossed with Alfredo sauce. Your choice of chicken ($14.95) or shrimp ($16.95).",
    price: "$14.95 / $16.95",
  },
];

function Entrees() {
  return (
    <div className="food-subcategory-menu">
      {entrees.map((subcategory) => (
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

export default Entrees;
