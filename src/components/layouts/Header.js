import React, { useState } from 'react'
import logo from "../../Food_Assets/assets/logo/logo.png";
import { NavLink } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";


export default function Header() {
    const user=JSON.parse(localStorage.getItem("user")||"null");


    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
            <div className="container-fluid ">

                <NavLink className="navbar-brand" to="/">
                    <img src={logo} alt="logo" style={{ height: "40px" }} />
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/">Home</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/about">About</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/menu">Our Menu</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/shop">Shop</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/blog">Blog</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger" : "nav-link fw-bold"
                            } to="/contact">Contact</NavLink>
                        </li>
                        <li className="nav-item position-relative">
                            <NavLink
                                to="/cart"
                                className={({ isActive }) =>
                                    isActive
                                        ? "nav-link fw-bold text-danger"
                                        : "nav-link fw-bold"
                                }
                            >
                                <i class="bi bi-cart-check-fill fs-3"></i>

                                {(
                                    <span style={{fontSize:"7px",marginRight:"10px"}} className="badge bg-danger  text-white position-absolute top-10 start-70 translate-middle mt-1">
                                        {/* {item.length} */}
                                    </span>
                                )}
                            </NavLink>
                        </li>

                         <li className="nav-item">
                            <NavLink className={({ isActive }) =>
                                isActive ? "nav-link fw-bold text-danger fs-4" : "nav-link fw-bold fs-4"
                            } to={user?`/UserProfile/${user.name}`:"/login"}><i class="bi bi-person-circle"></i></NavLink>
                        </li>
                       
                    </ul>
                </div>

            </div>
        </nav>
    );
}
