import React from 'react'
import About from "../../Food_Assets/assets/about/about-1.jpg"
import { Link } from 'react-router'
export default function Home2() {
  return (
    <div
         className="container-fluid position-relative d-flex flex-column align-items-center p-5"
         style={{
           minHeight: "100vh",
           backgroundImage: `url(${About})`,
           backgroundSize: "cover",
           backgroundPosition: "center",
         }}
       >
        <div className='text-center'>
          <h2 className=' display-4 fw-bold'>THE BURGER TASTES BETTER WHEN</h2>
        <h2 className=' display-4 fw-bold'>YOU EAT WITH YOUR FAMILY</h2>
        </div>
        <div  className='text-center text-secondary'>
          <p>More smiles, more laughter, more flavor in every bite.</p>
          <p>Family time tastes best with a burger in hand.</p>
           <Link className='btn btn-outline-danger fw-bold mb-2 mt-2' to="/menu">EXPLORE FULL MENU</Link>
        </div>


    </div>
  )
}
