import React from 'react'
import { promotion } from './Home4data'
import { Link } from 'react-router-dom'

export default function Home5() {
    return (
        <div className="container-fluid p-5 bg-secondary text-center">
            <h1
                className="text-warning fw-bold mb-5"
                style={{ textDecoration: "line-through" }}
            >
                PROMO
            </h1>
            <div className="row justify-content-evenly align-items-center">
                {promotion.map((p) => (
                    <div
                        key={p.id}
                        className="col-lg-6 col-md-6 col-sm-12 mb-4 d-flex justify-content-center"
                    >
                        <Link to={p.link} className="text-decoration-none w-100 d-flex justify-content-center">
                            <div
                                className="card burger-card text-white"
                                style={{ width: "23rem", backgroundColor: "#1f1f1f" }}
                            >

                                <div className="position-relative overflow-hidden text-center">
                                    <img
                                        src={p.img}
                                        className="card-img-top burger-img"
                                        alt="Tasty Burger Promotion"
                                    />


                                    <span className="position-absolute top-0 start-0 m-3 badge bg-danger fs-6">
                                        HOT DEAL
                                    </span>
                                </div>

                                <div className="card-body text-center">
                                    <h5 className="text-warning fw-bold">Get Flat 30% Off</h5>
                                    <h3 className="fw-bold">Delicious Burgers</h3>
                                    <p className="text-secondary">
                                        Limited time offer on all premium burgers.
                                    </p>

                                    <button className="btn btn-danger mt-2">
                                        Order Now
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}
