function HoursLocation() {
  return (
    <div id="hours-location">
      <div className="wooden-sign">
        <img
          id="wooden-sign-pic"
          src="/images/blank-sign-with-rope-2-gradient-background-cropped.png"
          alt=""
        />

        <div className="hours-background"></div>

        <div id="hours-content">
          <div id="hours-text" className="cowboy-text">
            ✯ HOURS ✯
          </div>

          <div>Tues - Fri: 3 PM - 10 PM</div>
          <div>Sat: 11 AM - 10 PM</div>
          <div>Sun: 12 PM - 8 PM</div>
          <div>Closed Monday</div>
        </div>
      </div>

      <div className="wooden-sign">
        <img
          id="wooden-sign-pic-no-rope"
          src="/images/blank-sign-2-no-rope-gradient-background-cropped.png"
          alt=""
        />

        <div id="location-content">
          <div id="hours-text" className="cowboy-text">
            <i id="location-icon" className="fa-solid fa-location-dot"></i>
            LOCATION
          </div>

          <div>1121 Mauch Chunk Rd</div>
          <div>Palmerton, PA 18071</div>

          <div>
            <i id="facebook-icon" className="fa-brands fa-square-facebook"></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HoursLocation;
