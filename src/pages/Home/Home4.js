import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Home4() {
    const [burgers, setBurgers] = useState([]);


    const [like, setLike] = useState({});
    const user = JSON.parse(localStorage.getItem("user"));


    // const [item, SetItem] = useState([]);

    const AddItemsToCart = async (item) => {
        let url = "http://localhost:8080/user/AddItems"
        let response = await fetch(url, {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userid: user.id,
                name: item.name,
                image: item.image,
                price: item.price,
                ratings: item.rating,
                about: item.about,
                quantity: 1
            })
        })

        const data = await response.json();
        // console.log("Added to cart:", data);

    }


    const fetchProducts = async () => {
        let url = "http://localhost:8080/TastyBurgers/Data";
        let data = await fetch(url);
        data = await data.json();

        setBurgers(data);
    }

    const addlike = async (id) => {
        let url = `http://localhost:8080/user/${user.id}/like/${id}`;
        let data = await fetch(url, {
            method: "POST"
        })
        data = await data.json();
        setLike(prev => ({ ...prev, [data.Productid]: data.liked}));
        // console.log(like);
        // console.log(data);
        
        
    }

    const fetchLiked = async () => {
        const url = `http://localhost:8080/user/favorites/${user.id}`;
        const res = await fetch(url);
        const data = await res.json();

    
        const likedMap = {};
        data.forEach(item => {
            likedMap[item.Productid] = true;
        });
        setLike(likedMap);
        
    };


    useEffect(() => {
        fetchProducts();
        fetchLiked();
    }, []);
    return (
        <div className="container-fluid d-flex flex-column align-items-center p-5">

            <div className="text-center mb-4">
                <h1 className="text-danger fw-bold">OUR CRAZY BURGERS</h1>
                <p className="text-secondary">
                    Our Crazy Burgers are loaded with bold flavors and premium ingredients that make every bite unforgettable
                </p>
            </div>

            <div className="row w-100 justify-content-center">
                {burgers.map((burger, index) => (
                    <div
                        key={index}
                        className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center"
                    >
                        <div className="card h-100 burger-card" style={{ width: "18rem" }}>

                            <div className="position-relative overflow-hidden text-center">
                                <img
                                    src={burger.image}
                                    className="card-img-top burger-img"
                                    alt={burger.name}
                                />

                                <button className="btn btn-warning add-cart-btn mt-2"
                                    onClick={() => AddItemsToCart(burger)
                                    }
                                >
                                    <b>Add to Cart</b> <i class="bi bi-cart-check-fill"></i>
                                </button>

                            </div>
                            <div className="mb-2 text-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <i
                                        key={star}
                                        className={
                                            star <= Math.floor(burger.rating)
                                                ? "bi bi-star-fill text-warning"
                                                : star - burger.rating === 0.5
                                                    ? "bi bi-star-half text-warning"
                                                    : "bi bi-star text-warning"
                                        }
                                        style={{ marginRight: "3px" }}
                                    ></i>
                                ))}
                                <small className="text-muted ms-2">{burger.rating}</small>
                                <Link onClick={() => {
                                    addlike(burger.id)
                                }}><i className={`bi bi-suit-${like[burger.id] ? 'heart-fill' : 'heart'} ms-5 text-danger`}></i></Link>

                            </div>


                            <div className="card-body d-flex flex-column text-center">
                                <h5 className="card-title">{burger.name}</h5>
                                <p className="card-text flex-grow-1">{burger.about}</p>
                                <div className="btn btn-outline-danger fw-bold">
                                    ₹ {burger.price}
                                </div>
                            </div>

                        </div>

                    </div>
                ))}
            </div>

        </div>
    )
}
