import React from 'react'
import image from "../Images/Tops.png";
import Image from "../Images/menswear.webp"
import footwear from "../Images/footwear.webp";
import homedec from "../Images/homedecor.webp";
import beauty from "../Images/beauty.webp";
import accessory from "../Images/accessories.webp";

function Collection() {
  return (
    <div>
      <div className="collitems">
        <div className="collimg">
          <img src={image} alt="" />
          <h3>Western Dresses</h3>
        </div>
        <div className="collimg">
          <img src={Image} alt="" />
          <h3>Mens wear</h3>
        </div>
        <div className="collimg">
          <img src={footwear} alt="" />
          <h3>Foot wear</h3>
        </div>
        <div className="collimg">
          <img src={homedec} alt="" />
          <h3>Home decor</h3>
        </div>
        <div className="collimg">
          <img src={beauty} alt="" />
          <h3>Beauty</h3>
        </div>
        <div className="collimg">
          <img src={accessory} alt="" />
          <h3>Accessories</h3>
        </div>
        
      </div>
    </div>
  )
}

export default Collection
