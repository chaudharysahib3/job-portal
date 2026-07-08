import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import "./AppDownload.css";

const AppDownload = () => {
  return (
    <section className="download-section">

      <div className="download-content">

        <h2>Get the SCN Jobs App</h2>

        <p>
          Search jobs anytime, receive instant notifications and apply
          anywhere directly from your mobile.
        </p>

        <div className="store-buttons">

          <button className="store-btn">

            <FaGooglePlay />

            <div>
              <span>GET IT ON</span>
              <h4>Google Play</h4>
            </div>

          </button>

          <button className="store-btn">

            <FaApple />

            <div>
              <span>Download on the</span>
              <h4>App Store</h4>
            </div>

          </button>

        </div>

      </div>

    </section>
  );
};

export default AppDownload;