import React from 'react'
import promo from "../../Food_Assets/assets/promotion/pro.png"

export default function Home6() {
  return (
    <div className="container-fluid p-5">
      <div className="row justify-content-center align-items-center">

        {/* Image Section */}
        <div className="col-lg-6 col-md-12 text-center mb-4">
          <img
            src={promo}
            alt="Burger Promotion"
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Text Section */}
        <div className="col-lg-6 col-md-12 text-center">
          <h1 className="fw-bolder">NOTHING BRINGS PEOPLE</h1>
          <h1 className="fw-bolder">TOGETHER LIKE A GOOD</h1>
          <h1 className="fw-bolder text-danger">BURGER</h1>

          <p className="mt-3">
            The burger was incredibly juicy with a perfectly grilled patty and fresh
            ingredients that balanced flavor in every bite. The soft bun complemented
            the fillings well without overpowering the taste. Overall, it was a
            satisfying and delicious experience worth trying again.
          </p>

          <ul className="list-unstyled mt-3">
            <li>🍔 Rich, well-seasoned patty with fresh toppings</li>
            <li>🥯 Soft bun with perfect texture</li>
            <li>⭐ Great taste and value for money</li>
          </ul>
        </div>

      </div>
    </div>
  )
}
