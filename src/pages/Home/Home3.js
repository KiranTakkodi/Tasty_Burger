import React from 'react'
import pizza from "../../Food_Assets/assets/about/pizza.png"
import salad from "../../Food_Assets/assets/about/salad.png"
import bike from "../../Food_Assets/assets/about/delivery-bike.png"


export default function Home3() {
    return (
        <div
            className="container-fluid position-relative d-flex align-items-center p-5"
            style={{
                minHeight: "25vh",
                backgroundColor: 'rgb(255,204,0)',
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="row w-100 align-items-center position-relative">

                <div className="col-lg-4 col-md-4 text-center mb-4 mb-lg-0">
                    <img
                        src={pizza}
                        alt=""
                        className="img-fluid mb-3"
                        style={{ maxHeight: "100px" }}
                    />
                    <p>Our pizzas are made using authentic recipes that bring out the true taste of original pizza. Every bite is packed with rich flavors, perfectly baked crust, and traditional sauce. We stay true to classic methods to deliver real pizza goodness.</p>
                </div>
                 <div className="col-lg-4 col-md-4 text-center mb-4 mb-lg-0">
                    <img
                        src={salad}
                        alt=""
                        className="img-fluid mb-3"
                        style={{ maxHeight: "100px" }}
                    />
                    <p>We use only high-quality, fresh ingredients to prepare every pizza. From real cheese to farm-fresh vegetables, quality is never compromised. Each pizza is crafted with care and hygiene. You can taste the difference in every slice.</p>
                </div>
                 <div className="col-lg-4 col-md-4 text-center mb-4 mb-lg-0">
                    <img
                        src={bike}
                        alt=""
                        className="img-fluid mb-3"
                        style={{ maxHeight: "100px" }}
                    />
                    <p>We value your time and ensure quick, reliable delivery. Your pizza reaches your doorstep hot and fresh. Our delivery system is designed for speed and safety. Enjoy great pizza without long waiting times.</p>
                </div>
            </div>

        </div>
    )
}
