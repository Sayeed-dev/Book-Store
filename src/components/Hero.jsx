import React from "react";
import Background from "../assets/hero-bg.jpg"; // Example background image, replace with your own;
const Hero = () => {
  return (
    <div
      className="bg-cover bg-center flex flex-col items-center justify-start h-screen"
      style={{ backgroundImage: `url(${Background})` }}
    >
      <h1 className="text-7xl font-bold text-center mt-10 text-white">
        Welcome to Bookstore
      </h1>
      <p className="text-center mt-4 text-lg text-white">
        Discover your next great read with us!
      </p>
    </div>
  );
};
export default Hero;
