import React, { useEffect } from 'react'
import { Clider } from './Home4data'
import { Carousel } from 'bootstrap'

export default function Brands() {

    useEffect(() => {
        const element = document.querySelector('#carouselExampleSlidesOnly')
        new Carousel(element, {
            interval: 3000,
            pause: false,
            ride: 'carousel'
        })
    }, [])

    const chunkSize = 3;
    const slides = [];
    for (let i = 0; i < Clider.length; i += chunkSize) {
        slides.push(Clider.slice(i, i + chunkSize));
    }

    return (
        <div
            id="carouselExampleSlidesOnly"
            className="carousel slide text-center"
        >
            <h1 className='fw-bold'>OUR BRANDS</h1>
            <div className="carousel-inner">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`carousel-item ${index === 0 ? "active" : ""}`}
                    >
                        <div className="d-flex justify-content-evenly">
                            {slide.map((clide, i) => (
                                <img
                                    key={i}
                                    src={clide.img}
                                    style={{ height: "100px", margin: "1px" }}
                                    alt={`brand-${i}`}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
