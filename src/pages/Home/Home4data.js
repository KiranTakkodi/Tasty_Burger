import promo1 from "../../Food_Assets/assets/menu/p1.jpg"
import promo2 from "../../Food_Assets/assets/menu/p2.jpg"
import B1 from "../../Food_Assets/assets/brands/brand-11.png"
import B2 from "../../Food_Assets/assets/brands/brand-12.png"
import B3 from "../../Food_Assets/assets/brands/brand-13.png"
import B4 from "../../Food_Assets/assets/brands/brand-14.png"
import B5 from "../../Food_Assets/assets/brands/brand-15.png"
import B6 from "../../Food_Assets/assets/brands/brand-16.png"
import B7 from "../../Food_Assets/assets/brands/brand-17.png"
import B8 from "../../Food_Assets/assets/brands/brand-18.png"

import R1 from "../../Food_Assets/assets/blog/review-author-1.jpg"
import R2 from "../../Food_Assets/assets/blog/review-author-2.jpg"
import R3 from "../../Food_Assets/assets/blog/review-author-3.jpg"
import R4 from "../../Food_Assets/assets/blog/review-author-5.jpg"





const burgers = [
    {
        name: "Crispy Chicken",
        price: 199,
        about: "Golden fried crispy chicken patty with fresh lettuce and creamy sauce.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&h=400&fit=crop",
        rating:3,
        qty:1
    },
    {
        name: "Ultimate Bacon",
        price: 249,
        about: "Juicy beef patty loaded with crispy bacon, cheese, and smoky flavor.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&h=400&fit=crop",
        rating:4.5,
        qty:1
    },
    {
        name: "Black Sheep",
        price: 229,
        about: "Bold and unique burger with rich spices and signature house sauce.",
        image: "https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?w=500&h=400&fit=crop",
        rating:5,
        qty:1
    },
    {
        name: "Vegan Burger",
        price: 189,
        about: "Plant-based patty with fresh veggies and healthy, delicious taste.",
        image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&h=400&fit=crop",
        rating:3,
        qty:1
    },
    {
        name: "Double Burger",
        price: 269,
        about: "Two juicy patties stacked with cheese for extra flavor and fullness.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
        rating:1,
        qty:1
    },
    {
        name: "Turkey Burger",
        price: 219,
        about: "Lean turkey patty grilled perfectly for a lighter yet tasty bite.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&h=400&fit=crop",
        rating:3.5,
        qty:1
    },
    {
        name: "Smokey House",
        price: 239,
        about: "Smokey grilled patty topped with BBQ sauce and melted cheese.",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&h=400&fit=crop",
        rating:2.7,
        qty:1
    },
    {
        name: "Classic Burger",
        price: 179,
        about: "Timeless classic burger with fresh bun, patty, and simple flavors.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&h=400&fit=crop",
        rating:3,
        qty:1
    }
];

export default burgers;


//  promotions ///

export const promotion = [
  {
    id: 1,
    img:`${promo1}`,
    link: "/menu"
  },
  {
    id: 2,
    img: `${promo2}`,
    link: "/menu"
  }
];

//clider Data

export const Clider=[
    {
        img:B1
    },
    {
        img:B2
    },
    {
        img:B3
    },
    {
        img:B4
    },
    {
        img:B5
    },
    {
        img:B6
    },
    {
        img:B7
    },
    {
        img:B8
    },
    {
        img:B5
    }
]

// reviews//
export const Reviews=[
    {
        name:"RAHUL SHARMA",
        img:R1,
        review:"The burger was incredibly juicy and full of flavor.Fresh ingredients and a perfectly toasted bun made every bite satisfying.Definitely a place I’ll keep coming back to.",
        star:4.5
    },
    {
        name:"ANANYA PATEL",
        img:R2,
        review:"Amazing taste with generous portions and great presentation.The smoky flavor and melted cheese were spot on.One of the best burger experiences I’ve had.",
        star:4
    },
    {
        name:"ARJUN MEHTA",
        img:R3,
        review:"Loved how fresh and well-seasoned everything was.The patty was cooked perfectly and the sauces balanced the flavors nicely.Highly recommended for burger lovers.",
        star:5
    },
    {
        name:"SNEHA REDDY",
        img:R4,
        review:"Fast service and consistently delicious food.The burger was rich, juicy, and packed with flavor.Worth every penny and perfect for a quick treat.",
        star:3.5
    }
]



