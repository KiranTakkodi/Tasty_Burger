import React from 'react'
import Apple from "../../Food_Assets/assets/shop/appstore.png"
import Play from "../../Food_Assets/assets/shop/googleplay.png"
import Eshop from "../../Food_Assets/assets/shop/e-shop.png"

export default function Home7() {
  return (
    <div className="container-fluid position-relative d-flex flex-wrap justify-content-evenly align-items-center p-5 bg-warning">
      
      
      <div className="text-center col-lg-6 col-md-12 mb-4">
        <h1 className="fw-bold" style={{ color: "brown" }}>
          DOWNLOAD MOBILE APP AND
        </h1>
        <h1 className="fw-bold display-2" style={{ color: "brown" }}>
          SAVE UP TO 20%
        </h1>
        <p>
          Download your favorites instantly with ease.<br />
          Save 20% today and enjoy more for less.
        </p>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <img
            src={Apple}
            alt="Download on App Store"
            style={{ height: "50px", width: "100px" }}
          />
          <img
            src={Play}
            alt="Get it on Google Play"
            style={{ height: "50px", width: "100px" }}
          />
        </div>
      </div>

      
      <div className="text-center col-lg-6 col-md-12">
        <img
          src={Eshop}
          alt="E-shop mobile app"
          className="img-fluid"
        />
      </div>
    </div>
  )
}