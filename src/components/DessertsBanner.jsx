import "../styles/food.css";

function DessertsBanner({ title, titleClass }) {
  return (
    <div id="main-food-section">
      <img
        id="out-back-cozy-lights-image"
        src="/images/dessert-menu-items/reeses-pie-cropped.JPG"
        alt="Outdoor dining area with cozy lights"
      />

      <div id="overlay-food-background"></div>

      <div id="overlay-food-content">
        <img
          id="food-logo"
          src="/images/logo.jpeg"
          alt="West End Saloon logo"
        />

        <div id="overlay-food" className={titleClass}>
          {title}
        </div>

        <div className="cowboy-text" id="overlay-food-drinks-times">
          DELICIOUS DESSERTS ✯ SWEET MOMENTS
        </div>
      </div>
    </div>
  );
}

export default DessertsBanner;
