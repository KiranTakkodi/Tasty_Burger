import React from 'react'

import Deliverbanner from "../../Food_Assets/assets/footer/banner-1.jpg"
export default function DeliveryBanner() {
    return (
        <div className="container-fluid position-relative d-flex flex-column align-items-center p-5 pt-5 text-center" style={{
            backgroundImage: `url(${Deliverbanner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "50vh",
        }}>
            <h1 className="fw-bold">
                WE GUARANTEE
            </h1>
            <h1 className="fw-bold display-2">
                30 MINUTES DELIVERY!
            </h1>
            <p className="text-secondary">Fast and reliable delivery right to your doorstep in just 30 minutes.<br />
                Hot, fresh, and delicious—because great food shouldn’t keep you waiting.</p>

                <button className="btn btn-danger fw-bold">Call:999-888-777</button>

        </div>
    )
}
