import HoursLocation from "./HoursLocation";

function Description() {
  return (
    <div id="description">
      <img
        id="flag-pic"
        src="/images/front-flag-1-cropped.jpg"
        alt="West End Saloon exterior with American flag"
      />

      <div className="description-text cowboy-text">
        <div className="small-description phrase">A UNIQUE BLEND OF</div>

        <div className="large-description phrase">ROCK & ROLL SOUL,</div>

        <div className="large-description phrase">AMERICAN SPIRIT,</div>

        <div className="large-description phrase">AND OLD WEST CHARM</div>

        <div className="small-description phrase">✯ ✯ ✯ ✯ ✯ ✯ ✯</div>

        <p>
          The West End Saloon is where great food, good drinks, and timeless
          vibes come together.
        </p>

        <button id="learn-more-button" className="red-wood-button cowboy-text">
          LEARN MORE ✯
        </button>
      </div>

      <HoursLocation />
    </div>
  );
}

export default Description;
