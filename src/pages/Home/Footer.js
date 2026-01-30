import React from 'react'

export default function Footer() {
    return (
        <div
            className="container-fluid position-relative text-center d-flex flex-column align-items-center p-5">
                <hr/>
            <div className='container'>
                <div className='row justify-content-center g-4'>
                    <div className='col-lg-3 col-md-3 col-sm-6'>
                        <h4 className='mb-4'>LOCATION</h4>
                        <p className='text-secondary'>📍 Location
                            123 Burger Street, Food Plaza
                            Bangalore, Karnataka – 560001</p>
                    </div>
                    <div className='col-lg-3 col-md-3 col-sm-6'>
                        <h4 className='mb-4'>🕒WORKING HOURS</h4>
                        <p className='text-secondary'>Monday – Friday: 10:00 AM – 10:00 PM</p>
                        <p className='text-secondary'>Saturday: 11:00 AM – 11:30 PM</p>
                        <p className='text-secondary'>Sunday: 12:00 PM – 10:00 PM</p>
                    </div>
                    <div className='col-lg-3 col-md-3 col-sm-6'>
                        <h4 className='mb-4'>ORDER NOW</h4>
                        <p className='text-secondary'>🍔 Fun & Foodie</p>
                        <p className='text-secondary'>Hungry? Your Perfect Burger Is Just One Click Away — ORDER NOW!</p>
                        <h5 className='fw-bold text-warning'>999-888-777</h5>
                    </div>
                    <div className='col-lg-3 col-md-3 col-sm-6'>
                        <h4 className='mb-4'>FOLLOW US</h4>
                        <p className='text-secondary'>Where Burgers Lovers Unite</p>
                        <div className='d-flex flex-row justify-content-evenly'>
                            <i class="bi bi-facebook"></i>
                            <i class="bi bi-twitter"></i>
                            <i class="bi bi-instagram"></i>
                            <i class="bi bi-youtube"></i>
                        </div>
                    </div>
                </div>
                <hr/>
                <div>
                    <i class="bi bi-c-circle"> 2025 <span className='text-secondary'>KIRAN.</span> All Rights Reserved   |   About Us   |   Terms Of Use   |   Privacy Policy</i>
                </div>

            </div>

        </div>
    )
}
