
import React from "react";

function Banner() {
  return (
    <header className="banner">
      <div className="banner-content">
        <p className="banner-label">NETFLIX ORIGINAL</p>

        <h1>STRANGER THINGS</h1>

        <p className="banner-description">
          When a young boy disappears, a small town uncovers
          a mystery involving secret experiments and supernatural forces.
        </p>

        <div className="banner-buttons">
          <button className="play-btn">▶ Play</button>
          <button className="info-btn">ⓘ More Info</button>
        </div>
      </div>

      <div className="banner-fade"></div>
    </header>
  );
}

export default Banner;
