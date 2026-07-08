import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import SearchBox from "../components/SearchBox/SearchBox";
import AppDownload from "../components/AppDownload/AppDownload";

const Landing = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBox />
      <AppDownload />
    </>
  );
};

export default Landing;