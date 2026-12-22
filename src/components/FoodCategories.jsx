import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "SALOON STARTERS",
    image: "/images/food-menu-items/bites-cropped.jpeg",
    url: "/food/saloon-starters",
  },
  {
    name: "TOTALLY FRIED",
    image: "/images/food-menu-items/potstickers.jpg",
    url: "/food/totally-fried",
  },
  {
    name: "SOUP & SALAD",
    image: "/images/food-menu-items/shrimp-salad-cropped-1.jpeg",
    url: "/food/soup-and-salad",
  },
  {
    name: "ENTREES",
    image: "/images/food-menu-items/broiled-haddock.jpg",
    url: "/food/entrees",
  },
  {
    name: "SALOON BURGERS",
    image: "/images/food-menu-items/burgers.JPG",
    url: "/food/saloon-burgers",
  },
  {
    name: "CHICKEN SANDWICHES",
    image: "/images/food-menu-items/chicken-cheesesteak.jpg",
    url: "/food/chicken-sandwiches",
  },
  {
    name: "STEAK SANDWICHES",
    image: "/images/food-menu-items/california-cheesesteak.jpg",
    url: "/food/steak-sandwiches",
  },
  {
    name: "SANDWICHES",
    image: "/images/food-menu-items/panini-cropped.JPG",
    url: "/food/sandwiches",
  },
  {
    name: "SIDES",
    image: "/images/food-menu-items/green-beans.jpg",
    url: "/food/sides",
  },
];

function FoodCategories() {
  const navigate = useNavigate();
  return (
    <div className="food-categories">
      {categories.map((category) => (
        <div className="food-content" key={category.name}>
          <img
            className="food-page-food-pic"
            src={category.image}
            alt={category.name}
          />

          <button
            className="photo-button red-wood-button cowboy-text"
            onClick={() => navigate(category.url)}
          >
            ✯ {category.name} ✯
          </button>
        </div>
      ))}
    </div>
  );
}

export default FoodCategories;
