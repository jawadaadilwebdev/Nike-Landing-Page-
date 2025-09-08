import React from "react";

const HeroSection = () => {
  return (
    <section>
      <div className="hero-left">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p className="para">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP<br /> YOU WITH OUR
          SHOES.YOUR FEET DESERVE THE BEST AND WE’RE <br />HERE TO HELP YOU WITH OUR
          SHOES.
        </p>
        <div className="first-btns">
          <button className="shop-btn">Shop Now</button>
          <button className="category-btn">Category</button>
        </div>
        <p className="available">Also Available On</p>
        <div className="btn-container">
          <button><img src="/src/assets/flip.png" alt="" /></button>
          <button><img src="/src/assets/amazon.png" alt="" /></button>
        </div>
      </div>
      <div className="hero-right">
        <div>
            <img  src="/src/assets/shoes.png" alt="" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
