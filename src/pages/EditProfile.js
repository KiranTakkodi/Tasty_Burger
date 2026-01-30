import React, { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function EditProfile() {
    const Navigate=useNavigate();

    const [user, setUser] = useState({
        id:"",
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    // Load user from localStorage
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
            setUser({
                id:storedUser.id || "",
                name: storedUser.name || "",
                email: storedUser.email || "",
                phone: storedUser.phone || "",
                address: storedUser.address || ""
            });
        }
    }, []);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        let url = `http://localhost:8080/User/Update-Profile/${user.id}`;
        let response = await fetch(url, {
            method: "put",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: user.name,
                email: user.email,
                phonenumber: user.phone,
                address: user.address
            })
        })

        response= await response.json();


        // // Save updated data
        localStorage.setItem("user", JSON.stringify(response));
        alert("Profile Updated Successfully ✅");
        Navigate(`/UserProfile/${user.name}`)
        console.log(user);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">

                <div className="col-md-6">
                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-body p-4">
                            <h3 className="text-center mb-4">✏️ Edit Profile</h3>

                            {/* Profile Image */}
                            <div className="text-center mb-4">
                                <img
                                    src="https://i.imgur.com/8Km9tLL.png"
                                    alt="Profile"
                                    className="rounded-circle mb-2"
                                    width="120"
                                />
                            </div>
                            

                            {/* Name */}
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={user.name}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={user.email}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Phone */}
                            <div className="mb-3">
                                <label className="form-label">Phone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="phone"
                                    value={user.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <textarea
                                    className="form-control"
                                    name="address"
                                    rows="3"
                                    value={user.address}
                                    onChange={handleChange}
                                    placeholder="Enter your delivery address"
                                />
                            </div>


                            {/* Buttons */}
                            <div className="d-flex justify-content-between mt-4">
                                <button className="btn btn-outline-secondary" onClick={()=>Navigate(`/UserProfile/${user.name}`)}>
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-warning fw-bold"
                                    onClick={handleSave}
                                >
                                    Save Changes
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
