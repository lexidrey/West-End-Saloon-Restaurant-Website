import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const totallyFried = [
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "West End Sampler",
    description:
      "Fried mushrooms, cauliflower, hot poppers, corn nuggets, green beans, broccoli cheddar bites, and mozzarella sticks. Served with one dipping sauce upon request.",
    price: "$11.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Beer-Battered Onion Rings",
    description:
      "Beer-battered onion rings. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Batter Dipped Green Beans",
    description:
      "Batter dipped green beans. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Broccoli Cheddar Bites",
    description:
      "Broccoli cheddar bites. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fried Cauliflower",
    description:
      "Fried cauliflower. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fried Pickles",
    description: "Fried pickles. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Hot Poppers (4)",
    description:
      "Four hot poppers. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Corn Fritters",
    description: "Corn fritters. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Mozzarella Sticks",
    description:
      "Mozzarella sticks. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fried Mushrooms",
    description: "Fried mushrooms. Served with one dipping sauce upon request.",
    price: "$6.75",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Wasabi Crab Bites",
    description:
      "Wasabi crab bites. Served with one dipping sauce upon request.",
    price: "$7.50",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Cheesesteak Eggrolls",
    description:
      "Cheesesteak eggrolls. Served with one dipping sauce upon request.",
    price: "$7.99",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fried Cheeese Curds",
    description:
      "Fried cheese curds. Served with one dipping sauce upon request.",
    price: "$6.99",
  },
];

function TotallyFried() {
  return (
    <div className="food-subcategory-menu">
      {totallyFried.map((subcategory) => (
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

export default TotallyFried;
