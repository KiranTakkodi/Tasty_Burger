import React from 'react'
import Footer from './../Home/Footer'
import { Link } from 'react-router-dom'
import Chatgpt from "./ChatGPT Image Jan 23, 2026, 08_13_37 PM (1).png"
export default function Login() {
    return (
        <>
            <div className={`container-fluid d-flex flex-column justify-content-center align-items-center vh-100 bg-dark p-3`}>
                <div className="container">
                    <div className="row justify-content-center align-items-center g-4 ">
                        <div className="col-12 col-lg-6 mt-3">
                            <div className="card text-center bg-dark text-light p-4 rounded-4 shadow position-relative overflow-hidden">
                                <img src={Chatgpt}
                                    alt="Login Illustration"
                                    className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-50"
                                    style={{ zIndex: '0' }} />

                                <div className="position-relative" style={{ zIndex: '1' }}>
                                    <h2 className="text-warning mb-2 fw-bold">Welcome To TastyBurger 🍔🍟!</h2>
                                    <p className="mb-3">Login To Your Account</p>
                                    <div className="card-body border border-1 rounded-3 text-center text-light w-100">
                                        <p className="mb-3">Choose your preferred social account for instant access</p>
                                        {/* <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-google-fill"></i> Continue With Google
                                        </button>
                                        <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-github-fill"></i> Continue With GitHub
                                        </button> */}
                                        <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-microsoft-line"></i> Continue With Microsoft
                                        </button>
                                        <Link to="/Login/form" className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-microsoft-line"></i> Continue With Phone
                                        </Link>
                                    </div>
                                </div>

                                <div className="position-relative mt-3" style={{ zIndex: 1 }}>
                                    <h4>
                                        Don't have an account?{" "}
                                        <Link
                                            to="/signup"
                                            style={{
                                                textDecoration: "none",
                                                color: "rgb(21, 160, 220)",
                                            }}
                                        >
                                            SignUp
                                        </Link>
                                    </h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>

    )
}
