import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UserProfile({ setAuntentication }) {

    const [OrderHistory, setOrderHistory] = useState([]);
    const [Favorites, setFavourites] = useState([]);
    // const [OrderNotification, setOrderNotification] = useState();


    const user = JSON.parse(localStorage.getItem("user"));
    // console.log(user.address);


    const getOrderHistory = async () => {
        let url = `http://localhost:8080/user/OrderHistory/${user.id}`;
        let data = await fetch(url);
        data = await data.json();
        setOrderHistory(data);
    }

    const getFavorites = async () => {
        let url = `http://localhost:8080/user/favorites/${user.id}`
        let data = await fetch(url)
        data = await data.json();
        setFavourites(data);
    }

    function Logout() {
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("user");
        setAuntentication(false);
    }

    async function removeFromFavrites(id) {
        let url = `http://localhost:8080/user/${user.id}/like/${id}`;
        let data = await fetch(url, {
            method: "POST"
        })
        setFavourites(prev => prev.filter(f => f.productId !== id));
    }

    useEffect(() => {
        getOrderHistory();

        const interval = setInterval(() => {
            getOrderHistory();
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        getFavorites();
    }, [removeFromFavrites])

    return (
        <div className="container my-5">
            <div className="row g-4">

                <div className="col-md-4 d-flex flex-column gap-3">

                    {/* 👤 Profile Card */}
                    <div className="card text-center shadow-lg border-0">
                        <div className="card-body">
                            <img
                                src="https://i.imgur.com/8Km9tLL.png"
                                alt="User"
                                className="rounded-circle mb-3"
                                width="120"
                            />
                            <h4 className="fw-bold">{user.name}</h4>

                            <p className="text-muted">
                                <i className="bi bi-envelope-fill text-dark"></i> {user.email}
                            </p>

                            {user.phone && (
                                <p className="text-muted">
                                    <i className="bi bi-phone-fill text-dark"></i> {user.phone}
                                </p>
                            )}

                            <Link className="btn btn-warning w-100" to={`/EditProfile`}>
                                Edit Profile
                            </Link>
                        </div>
                    </div>



                    {/* ❤️ Favorites Box */}
                    <div className="card shadow border-0">
                        <div className="card-body">
                            <h5 className="fw-bold mb-3">❤️ Favorite Burgers</h5>

                            {Favorites.length === 0 ? (
                                <p className="text-muted text-center">No favorites yet</p>
                            ) : (
                                <ul className="list-group list-group-flush">
                                    {Favorites.map(fav => (
                                        <li
                                            key={fav.Productid}
                                            className="list-group-item d-flex align-items-center gap-2 justify-content-between"
                                        >
                                            <img
                                                src={fav.img}
                                                style={{
                                                    height: "30px",
                                                    width: "30px",
                                                    borderRadius: "50%"
                                                }}
                                            />
                                            <span className="fw-semibold">{fav.name}</span>
                                            <button onClick={() => removeFromFavrites(fav.Productid)} className="btn btn-sm btn-outline-danger"><i class="bi bi-x"></i></button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="card shadow border-0">
                        <div className="card-body text-center">

                            {user.address ? (
                                <>
                                    <h5 className="mb-3">🏠 Delivery Address</h5>
                                    <p className="text-muted">
                                        {user.address}
                                    </p>
                                </>
                            ) : (
                                <p className="text-muted">No address added yet</p>
                            )}

                        </div>
                    </div>



                    {/* 🚪 Logout Box */}
                    <div className="card shadow border-0">
                        <div className="card-body text-center">
                            <button
                                className="btn btn-danger w-100 fw-bold"
                                onClick={Logout}
                            >
                                Logout
                            </button>
                        </div>
                    </div>

                </div>


                {/* Profile Details */}
                <div className="col-md-8">
                    <div className="card shadow-lg border-0">
                        <div className="card-body">

                            <span><h5 className="mb-3 fw-bold">📦 Order History</h5>
                                <ul className="list-group mb-4">
                                    {OrderHistory.map((order, index) => (
                                        <div key={order.orderId} className="card mb-4 shadow">

                                            <div className="card-body">
                                                <h5 className="fw-bold">🧾 Order #{index + 1}</h5>
                                                <p className="text-success">Status:<b>{order.status}</b></p>
                                                {/* 🚨 ALERT if placed */}
                                                {order.status === "PLACED" && (
                                                    <div className="alert alert-warning py-2">
                                                        🚴 Your order is being prepared!
                                                    </div>
                                                )}

                                                {/* ✅ Delivered message */}
                                                {order.status === "DELIVERED" && (
                                                    <div className="alert alert-success py-2">
                                                        ✅ Delivered successfully!
                                                    </div>
                                                )}
                                                <p className="text-danger fw-bold">Total: ₹{order.total}</p>

                                                <hr />

                                                <h6>Items:</h6>

                                                <ul className="list-group">
                                                    {order.allitems.map((item, index) => (
                                                        <li key={index} className="list-group-item">
                                                            🍔 {item.productName} × {item.quantity} — ₹{item.price}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                        </div>
                                    ))}

                                </ul></span>
                        </div>
                    </div>
                </div>

            </div>
        </div >
    );
};


