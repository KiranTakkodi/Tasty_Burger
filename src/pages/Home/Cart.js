import React, { useEffect, useState } from "react";

export default function Cart() {

    const [burgers, setBurgers] = useState([]);
    const DELIVERY_FEE = 49;
    const [isplaced, setIsPlaced] = useState();
    // const[count,SetItemCount]=useState();

    // 🔹 Base total using quantity
    const baseTotal = burgers.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const [discountPercent, setDiscountPercent] = useState(0);
    const [freeDelivery, setFreeDelivery] = useState(false);

    const discountAmount = (baseTotal * discountPercent) / 100;
    const deliveryCharge = freeDelivery ? 0 : DELIVERY_FEE;

    const finalTotal = Math.round(
        baseTotal - discountAmount + deliveryCharge
    );

    const user = JSON.parse(localStorage.getItem("user"));


    const fetchItems = async () => {
        let url = `http://localhost:8080/user/CartItems/${user.id}`
        let data = await fetch(url);
        data = await data.json();
        // console.log(data);
        setBurgers(data);

    }

    const IncreaseQuantity = async (id) => {
        let url = `http://localhost:8080/user/AddQuantity/${id}`;
        const res = await fetch(url,
            { method: "PATCH" }
        );
        await fetchItems();
    };


    const DecreaseQuantity = async (id) => {
        let url = `http://localhost:8080/user/ReduceQuantity/${id}`;
        let data = await fetch(url, {
            method: "PATCH"
        });
        await fetchItems();
    }

    const DeleteItem = async (id) => {
        let url = `http://localhost:8080/user/Delete/${id}`;
        let data = await fetch(url, {
            method: "DELETE"
        });
        await fetchItems();
    }

    const PlaceOrder = async () => {
        let url = `http://localhost:8080/user/placeorder/${user.id}`;
        let data = await fetch(url, {
            method: "POST"
        });

        data = await data.json();
        console.log(data);
        await fetchItems();
        setIsPlaced(true);

        setTimeout(() => {
            setIsPlaced();
        }, 3000);
    }

    useEffect(() => {
        fetchItems()
    }, []);

    return (
        <div className="container my-4">

            <h2 className="text-center mb-4 fw-bold text-danger display-5" style={{ textDecoration: "line-through" }}>Your Cart</h2>

            {burgers.length === 0 ? (
                <h3 className="text-center fw-bold text-warning display-1">
                    Your Cart Is Empty 🛒 !!!...
                </h3>
            ) : (
                <>

                    <div className="table-responsive">
                        <table className="table table-bordered align-middle text-center mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>Item</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Qty</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>

                            <tbody>
                                {burgers.map((burger, index) => (
                                    <tr key={index}>
                                        <td>
                                            <img
                                                src={burger.image}
                                                alt={burger.name}
                                                className="img-fluid"
                                                style={{ maxWidth: "80px", borderRadius: "50%" }}
                                            />
                                        </td>

                                        <td className="text-wrap">{burger.name}</td>

                                        <td>₹ {burger.price}</td>


                                        <td>
                                            <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-1">
                                                <button
                                                    type="button"
                                                    className="btn btn-link p-0"
                                                    disabled={burger.quantity <= 1}
                                                    onClick={() => DecreaseQuantity(burger.id)}
                                                >
                                                    <i className="bi bi-dash-square"></i>
                                                </button>

                                                <span className="fw-bold">{burger.quantity}</span>

                                                <button
                                                    type="button"
                                                    className="btn btn-link p-0"
                                                    onClick={() => IncreaseQuantity(burger.id)}
                                                >
                                                    <i className="bi bi-plus-square"></i>
                                                </button>
                                            </div>
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => DeleteItem(burger.id)}
                                            >
                                                <i className="bi bi-trash3-fill"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>


                    <div className="d-flex justify-content-center mt-4">
                        <div className="card p-3 w-100 mx-auto" style={{ maxWidth: "400px" }}>
                            <p className="mb-1">Items Total: ₹ {baseTotal}</p>

                            <p className="mb-1">
                                Delivery <i className="bi bi-truck"></i> :
                                {freeDelivery ? (
                                    <span className="text-success fw-bold"> ₹ 0<i className="bi bi-check-lg"></i>
                                    </span>
                                ) : (
                                    <span className="text-danger fw-bold"> ₹ 49 <i className="bi bi-check-lg"></i>
                                    </span>
                                )}
                            </p>

                            {discountPercent > 0 && (
                                <p className="text-success mb-1">
                                    Discount ({discountPercent}%): − ₹{" "}
                                    {discountAmount.toFixed(2)}
                                </p>
                            )}

                            <hr />

                            <h5 className="text-danger text-center">
                                Payable Amount: ₹ {finalTotal}
                            </h5>

                            <button className="btn btn-success mt-3 w-100" onClick={() => PlaceOrder()}>
                                <i className="bi bi-paypal me-1"></i> Pay Now
                            </button>
                        </div>
                    </div>


                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-2 mt-3">
                        <button
                            className="btn btn-outline-secondary rounded-pill"
                            onClick={() => setDiscountPercent(10)}
                            disabled={discountPercent === 10}
                        >
                            <i className="bi bi-ticket-perforated-fill me-1"></i>
                            10% OFF
                        </button>

                        <button
                            className="btn btn-outline-secondary rounded-pill"
                            onClick={() => setFreeDelivery(true)}
                            disabled={freeDelivery}
                        >
                            <i className="bi bi-ticket-perforated-fill me-1"></i>
                            Free Delivery
                        </button>
                    </div>
                </>
            )}

            {isplaced && <div className="alert alert-primary fs-3 text-center" role="alert">
                Your Order Has Been Placed!
            </div>}

        </div>
    );
}
