import React from "react";
import "./cryptoPayment.css";

import element4 from "../../assets/images/elements/element_4.svg";
import element5 from "../../assets/images/elements/element_5.svg";
const CryptoPayment = () => {
  return (
    <div className="crypto-payment-area bg-color-white pb--100 pb_sm--50">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="crypto-payment-area-item">
              <div className="col-lg-7 mx-auto">
                <div className="section-title-wrapper">
                  <h2 className="title">
                    Why <span>cpayment</span>?
                  </h2>
                  <p className="stitle">
                    Lorem ipsum dolor sit amet consectetur. Facilisis sit amet
                    arcu nunc non id fames. Nunc lobortis amet habitasse
                    aliquam. Gravida elementum eleifend eget donec tortor diam
                    eu nunc. Purus adipiscing proin quam aliquam at suspendisse
                    tortor.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Pay with Crypto
                  </a>
                </div>
              </div>
              <div className="element">
                <img
                  src={element4}
                  className="img-fluid element_4"
                  alt="Decorative Element 4"
                  draggable="false"
                />
                <img
                  src={element5}
                  className="img-fluid element_5"
                  alt="Decorative Element 5"
                  draggable="false"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoPayment;
