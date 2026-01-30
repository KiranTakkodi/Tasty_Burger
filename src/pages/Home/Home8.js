import React from 'react'
import Background from "../../Food_Assets/assets/blog/reviews.jpg"
import { Reviews } from './Home4data'

export default function Home8() {
    return (
        <div
            id="carouselExampleControls"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="3000"
            style={{
                backgroundImage: `url(${Background})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "60vh"
            }}
        >
            <div className="carousel-inner">

                {Reviews.map((review, index) => (
                    <div
                        key={index}
                        className={`carousel-item ${index === 0 ? "active" : ""}`}
                    >
                        <div
                            className="d-flex flex-column justify-content-center align-items-center text-white text-center"
                            style={{ minHeight: "60vh" }}
                        >
                            {/* Avatar */}
                            <div
                                style={{
                                    height: "60px",
                                    width: "60px",
                                    borderRadius: "50%",
                                    overflow: "hidden",
                                    marginBottom: "10px"
                                }}
                            >
                                <img
                                    src={review.img}
                                    alt={review.name}
                                    style={{ height: "100%", width: "100%", objectFit: "cover" }}
                                />
                            </div>

                            <div className="mb-1">{review.review}</div>
                            <div className='mb-2 text-center'>
                            {[1,2,3,4,5].map((star)=>{
                                return(
                                    <i className={star<=Math.floor(review.star)?'bi bi-star-fill text-warning':review.star-star===0.5?'bi bi-star-half text-warning':'bi bi-star text-warning'} style={{marginRight:"3px"}}></i>
                                )
                            })}
                            </div>
                            <h5>BY {review.name}</h5>
                        </div>
                    </div>
                ))}

            </div>

            {/* Controls */}
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleControls"
                data-bs-slide="prev"
            >
                <span className="carousel-control-prev-icon"></span>
            </button>

            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleControls"
                data-bs-slide="next"
            >
                <span className="carousel-control-next-icon"></span>
            </button>
        </div>
    )
}
