import React from 'react';
import "./brandArea.css";
import brand1 from "../../assets/images/brands/brand_1.png";
import brand2 from "../../assets/images/brands/brand_2.png";
import brand3 from "../../assets/images/brands/brand_3.png";
import brand4 from "../../assets/images/brands/brand_4.png";
import brand5 from "../../assets/images/brands/brand_5.png";
import brand6 from "../../assets/images/brands/brand_6.png";
import brand7 from "../../assets/images/brands/brand_7.png";
import brand8 from "../../assets/images/brands/brand_8.png";

const brands = [
    { src: brand1, alt: "Brand 1" },
    { src: brand2, alt: "Brand 2" },
    { src: brand3, alt: "Brand 3" },
    { src: brand4, alt: "Brand 4" },
    { src: brand5, alt: "Brand 5" },
    { src: brand6, alt: "Brand 6" },
    { src: brand7, alt: "Brand 7" },
    { src: brand8, alt: "Brand 8" },
];

const BrandArea = () => {
    return (
        <div className="cry-barnd-area mb--100 mb_sm--50">
            <div className="container">
                <div className="cry-barnd-section-wrapper">
                    <div className="row align-items-center">
                        <div className="col-12">
                            <div className="cry-barnd-title-wrapper">
                                <h2 className="title">
                                    Crypto Plugin Options for <span>Online Stores</span>
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-lg-10 col-12 mx-auto">
                            <div className="brand-img pt--50">
                                {brands.map((brand, index) => (
                                    <div className="col" key={index}>
                                        <img
                                            src={brand.src}
                                            className="img-fluid"
                                            alt={brand.alt}
                                            draggable="false"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandArea;
