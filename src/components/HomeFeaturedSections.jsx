import { useNavigate } from "react-router-dom";

function HomeFeaturedSections() {
  const navigate = useNavigate();
  return (
    <>
      {/* Food Drinks Atmosphere */}
      <div id="food-drinks-atmosphere" className="cowboy-text">
        <div className="food-drinks-atmosphere-content">
          <img
            className="home-page-food-pic"
            src="images/food-menu-items/bites-cropped.jpeg"
            alt="Honey mild buffalo bites with ranch and celery"
          />
          <button
            className="cowboy-text red-wood-button photo-button"
            onClick={() => navigate("/food")}
          >
            ✯ FOOD ✯
          </button>
        </div>

        <div className="food-drinks-atmosphere-content">
          <img
            className="home-page-food-pic"
            src="images/drinks-rotated.jpg"
            alt="Drinks at West End Saloon"
          />
          <button
            className="cowboy-text red-wood-button photo-button"
            onClick={() => navigate("/drinks")}
          >
            ✯ DRINKS ✯
          </button>
        </div>

        <div className="food-drinks-atmosphere-content">
          <img
            className="home-page-food-pic"
            src="images/atmosphere-2-cropped.jpg"
            alt="Atmosphere at West End Saloon"
          />
          <button
            className="cowboy-text red-wood-button photo-button"
            onClick={() => navigate("/gallery")}
          >
            ✯ ATMOSPHERE ✯
          </button>
        </div>
      </div>
    </>
  );
}

export default HomeFeaturedSections;
