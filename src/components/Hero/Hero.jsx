import React from "react";
import { FaSearch, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="trusted">
        ⭐ Trusted by 3,500+ companies
      </div>

      <h1>
        Find your next <span>opportunity</span>
        <br />
        faster than ever
      </h1>

      <p>
        The modern job portal connecting talent with opportunity.
        Search thousands of jobs, track applications,
        and get hired — all in one place.
      </p>

      <div className="search-card">

        <div className="search-input">

          <FaSearch className="icon" />

          <input
            type="text"
            placeholder="Job title, skill, or company"
          />

        </div>

        <div className="search-input">

          <FaMapMarkerAlt className="icon" />

          <input
            type="text"
            placeholder="Location"
          />

        </div>

        <button>
          Search Jobs
          <FaArrowRight />
        </button>

      </div>

      <div className="tags">

        <span>Popular:</span>

        <button>Frontend Developer</button>

        <button>Product Designer</button>

        <button>Remote</button>

        <button>Fresher</button>

      </div>

    </section>
  );
};

export default Hero;