import React from "react";
import hero from "../../Food_Assets/assets/hero/hero-1.jpg";
import burger from "../../Food_Assets/assets/hero/hero-2.png";
import { Link } from "react-router";

export default function Home1() {
  return (
    <div
      className="container-fluid position-relative d-flex align-items-center p-5"
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${hero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      ></div>

      <div className="row w-100 align-items-center position-relative">
       
        <div className="col-lg-6 col-md-12 text-center mb-4 mb-lg-0">
          <img
            src={burger}
            alt="burger"
            className="img-fluid"
            style={{ maxHeight: "420px" }}
          />
        </div>

        <div className="col-lg-6 col-md-12 text-white px-5 text-center text-lg-start">
          <h1 className="fw-bold display-1">New</h1>
          <h1 className="fw-bold display-1 text-warning">BURGER</h1>
          <h3 className="fw-bold mb-3">WITH ONION</h3>

          <p className="lead">
            Juicy, flame-grilled perfection layered with fresh veggies and
            melted cheese.
          </p>
          <p>
            Every bite delivers bold flavor and irresistible satisfaction.
          </p>

          <Link className="btn btn-outline-warning btn-lg mt-3 px-5 " to="/menu">
           <b> ORDER NOW</b>
          </Link>
        </div>
      </div>
    </div>
  );
}
