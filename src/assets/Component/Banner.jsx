import React from 'react'
import image from "../Images/sofa.png"

function Banner() {
    return (
        <div>
            <div className='bannerdata'>
                <div className="headline">
                    <h1>The most diverse <br /> selection of succulents!</h1>
                    <p>In addition to succulents in the assortment are plants, flowers, cacti.</p>
                    <div className="lmbtn">
                        <button>LEARN MORE</button>
                    </div>
                </div>
                <div className="bannerimg">
                    <img src={image} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Banner
