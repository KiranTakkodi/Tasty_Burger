import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import Img from "./LoginImg.png"

export default function LoginForm({ setAuntentication }) {

  const [email, SetEmail] = useState();
  const [password, SetPassword] = useState();




  const Login = async () => {
    let url = "http://localhost:8080/User/Login";
    let response = await fetch(url, {
      method: "post",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    })

    let data = await response.json();
    // console.log(data);

    if (data.status === "success") {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("user", JSON.stringify({
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phonenumber,
        address: data.address
      }));
      setAuntentication(true);
      console.log(data);
    } else {
      alert("Invalid User Email Or Password!")
    }
  }
  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundImage: `url(${Img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >

      <div className="card shadow-lg p-5 rounded-4" style={{ width: "550px" }}>
        <h3 className="text-center mb-1">Welcome Back To TastyBurger</h3>
        <p className="text-center text-muted mb-4">
          Login to continue ordering
        </p>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Email or Phone"
          onChange={(e) => SetEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => SetPassword(e.target.value)}
        />

        <button className="btn btn-warning w-100 fw-bold" onClick={Login}>Login</button>

        <p className="text-center mt-3">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}
