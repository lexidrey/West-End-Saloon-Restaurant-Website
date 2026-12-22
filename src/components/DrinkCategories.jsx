import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "DRAFT BEER",
    image: "/images/drink-menu-items/beer-cropped-2.jpg",
    url: "/drinks/draft-beer",
  },
  {
    name: "BOTTLED BEER",
    image: "/images/drink-menu-items/beer-cropped.JPG",
    url: "/drinks/bottled-beer",
  },
  {
    name: "COCKTAILS",
    image: "/images/drink-menu-items/christmas-sangria.JPG",
    url: "/drinks/cocktails",
  },
  {
    name: "WINE",
    image: "/images/drink-menu-items/wine-cropped.png",
    url: "/drinks/wine",
  },
  {
    name: "NONALCOHOLIC BEVERAGES",
    image: "/images/drink-menu-items/pineapple-juice-cropped.jpg",
    url: "/drinks/nonalcoholic-beverages",
  },
  {
    name: "SEASONAL SPECIALS",
    image: "/images/drink-menu-items/christmas-sangria.JPG",
    url: "/drinks/seasonal-specials",
  },
];

function DrinkCategories() {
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

export default DrinkCategories;
