import "../styles/home.css";
import HomeFeaturedSections from "../components/HomeFeaturedSections";
import Description from "../components/Description";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <>
      <div id="main-section">
        <div id="west-end-saloon">
          <img
            className="image"
            src="/images/saloon_edited_cropped.jpg"
            alt="Interior of West End Saloon"
          />

          <div id="overlay-background"></div>

          <div id="overlay-content">
            <img
              id="home-logo"
              src="/images/logo.jpeg"
              alt="West End Saloon logo"
            />

            <div id="overlay-west-end">West End</div>

            <div id="overlay-saloon">Saloon</div>

            <div className="cowboy-text" id="overlay-food-drinks-times">
              GREAT FOOD ✯ COLD DRINKS ✯ GOOD TIMES
            </div>

            <button
              className="cowboy-text red-wood-button"
              id="view-menu-button"
              onClick={() => navigate("/food")}
            >
              VIEW OUR MENU ✯
            </button>
          </div>
        </div>
      </div>

      <HomeFeaturedSections />

      <Description />
    </>
  );
}

export default Home;
