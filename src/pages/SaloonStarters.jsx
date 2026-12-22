import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const saloonStarters = [
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "12'' Pizza",
    description:
      "Extra toppings available for $1.00 each. Hamburger or pepperoni toppings available for $2.25 each.",
    price: "$10.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Buffalo Chicken Taco Pizza",
    description:
      "Buffalo chicken on top of a pizza shell with taco sauce and cheese.",
    price: "$15.85",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Shrimp Alfredo Pizza",
    description:
      "Pizza crust topped with alfredo sauce and grilled shrimp and cheese.",
    price: "$15.85",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Quesadilla",
    description:
      "A grilled tortilla wrap loaded with your choice of grilled shrimp or grilled chicken and cheese.",
    price: "$11.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Pub Pretzels",
    description:
      "Three soft pretzel sticks served with your choice of beer cheese, cheddar cheese, garlic butter, or cinnamon sugar.",
    price: "$9.25",
  },
  {
    image: "/images/food-menu-items/nachos-cropped.jpeg",
    name: "Nachos Supreme",
    description:
      "Ground beef and mozzarella and cheddar cheeses with salsa, lettuce, and tomato. Add sour cream for $0.75.",
    price: "$11.50",
  },
  {
    image: "/images/food-menu-items/wings-cropped.jpg",
    name: "Bangin' Buffalo Wings",
    description:
      "Served with bleu cheese and celery upon request. Choose between 12 or 20 wings.",
    price: "Market Value",
  },
  {
    image: "/images/food-menu-items/bites-cropped.jpeg",
    name: "Bangin' Boneless Buffalo Bites",
    description: "Served with bleu cheese and celery upon request.",
    price: "Market Value",
  },
  {
    image: "/images/food-menu-items/fried-shrimp-cropped.JPG",
    name: "Bangin' Buffalo Shrimp",
    description:
      "Served with bleu cheese and celery upon request. Choose between 12 shrimp ($13.25) or 20 shrimp ($22.25).",
    price: "$13.25 / $22.25",
  },
  {
    image: "/images/food-menu-items/bites-cropped.jpeg",
    name: "Bangin' Wing and Shrimp Combo",
    description:
      "Served with blue cheese and celery upon request. Choose between 12 or 20 pieces.",
    price: "Market Value",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Shrimp Cocktail",
    description: "Served with cocktail sauce.",
    price: "$10.50",
  },
  {
    image: "/images/food-menu-items/pierogies.jpg",
    name: "Homemade Pierogies (3)",
    description:
      "Three homemade pierogies, fried or sautéed with butter and onions.",
    price: "$5.95",
  },
  {
    image: "/images/food-menu-items/pierogies.jpg",
    name: "Mrs. T's Cheese Pierogies (3)",
    description: "Three Mrs. T's cheese pierogies.",
    price: "$3.50",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Potato Skins",
    description:
      "Filled with cheddar, mozzarella, and bacon. Add sour cream for $0.75.",
    price: "$8.50",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Mini Potato Pancakes",
    description: "Mini potato pancakes.",
    price: "$5.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Fries",
    description:
      "Seasoned curly fries ($4.25), fresh-cut fries ($4.50), or shoestring fries ($3.95). Add cheddar cheese or gravy for $1.50. Loaded fries with bacon, ranch, mozzarella, and cheddar cheese for $8.00.",
    price: "Starting at $3.95",
  },
  {
    image: "/images/food-menu-items/IMG_0004.JPEG",
    name: "Steamed Clams",
    description: "One pound of steamed clams.",
    price: "$10.95",
  },
];

function SaloonStarters() {
  return (
    <div className="food-subcategory-menu">
      {saloonStarters.map((subcategory) => (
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

export default SaloonStarters;
