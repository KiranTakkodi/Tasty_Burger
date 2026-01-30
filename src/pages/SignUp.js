import React from "react";
import { Link } from "react-router-dom";
import Footer from "./../pages/Home/Footer"

import SignUpImg from './../pages/Home/ChatGPT Image Jan 23, 2026, 08_13_37 PM (1).png'



export default function SignUp(props) {
    return (
        <>
            <div className={`container-fluid d-flex flex-column justify-content-center align-items-center vh-100 bg-dark`}>
                <div className="container">
                    <div className="row justify-content-center align-items-center g-4">
                        <div className="col-12 col-lg-6">
                            <div className="card text-center bg-dark text-light p-4 rounded-4 shadow position-relative overflow-hidden">
                                {/* Background Image */}
                                <img
                                    src={SignUpImg}
                                    alt="Login Illustration"
                                    className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-50"
                                    style={{ zIndex: 0 }}
                                />

                                {/* Card Content */}
                                <div className="position-relative" style={{ zIndex: 1 }}>
                                    <h2 className="text-warning mb-2 fw-bold">Welcome User!</h2>
                                    <p className="mb-3">Create Your Account</p>
                                    <div className="card-body border border-1 rounded-3 text-center text-light w-100">
                                        <p className="mb-3">
                                            Choose your preferred social account for instant Sign up
                                        </p>
                                        <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-google-fill"></i> Continue With Google
                                        </button>
                                        {/* <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-github-fill"></i> Continue With GitHub
                                        </button>
                                        <button className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-microsoft-line"></i> Continue With Microsoft
                                        </button> */}
                                        <Link to="/Signup/form" className="btn btn-outline-light rounded-3 fw-semibold mb-2 w-100 bg-dark p-2">
                                            <i className="ri-microsoft-line"></i> Continue With Phone
                                        </Link>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="d-flex justify-content-center text-center mt-5 align-items-center">
                                    <hr
                                        style={{
                                            flex: 1,
                                            border: "none",
                                            borderTop: "1px solid rgb(21, 160, 220)",
                                        }}
                                    />
                                    <span
                                        style={{
                                            padding: "0 10px",
                                            color: "rgb(21, 160, 220)",
                                        }}
                                    >
                                        <h3>Or</h3>
                                    </span>
                                    <hr
                                        style={{
                                            flex: 1,
                                            border: "none",
                                            borderTop: "1px solid rgb(21, 160, 220)",
                                        }}
                                    />
                                </div>

                                {/* Login Link */}
                                <div className="position-relative mt-3" style={{ zIndex: 1 }}>
                                    <h4>
                                        Already have an account?{" "}
                                        <Link
                                            to="/Login"
                                            style={{
                                                textDecoration: "none",
                                                color: "rgb(21, 160, 220)",
                                            }}
                                        >
                                            Login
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
    );
}
