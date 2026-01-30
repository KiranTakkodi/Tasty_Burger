import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Img from "./LoginImg.png"

export default function SignUpForm({ setAuntentication }) {
  const [username, SetName] = useState();
  const [email, SetEmail] = useState();
  const [password, SetPassword] = useState();

  const Navigate = useNavigate();


  const SignUp = async () => {
    let url = "http://localhost:8080/User/SignUp";
    let response = await fetch(url, {
      method: "post",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    })

    let data = await response.text();
    if (data === "SignUp Successfull") {
      alert("Sign Up Successfull");
      // setAuntentication(true);
      Navigate("/login")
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
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "550px" }}>
        <h3 className="text-center mb-1">Create Account</h3>
        <p className="text-center text-muted mb-4">
          Signup to start ordering
        </p>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Full Name"
          onChange={(e) => SetName(e.target.value)}
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => SetEmail(e.target.value)}
        />

        {/* <input
          type="tel"
          className="form-control mb-3"
          placeholder="Phone Number"
          onChange={(e)=>SetName(e.target.value)}
        /> */}

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => SetPassword(e.target.value)}
        />

        <button className="btn btn-warning w-100 fw-bold" onClick={SignUp}>
          Create Account
        </button>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
