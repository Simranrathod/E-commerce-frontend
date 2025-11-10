import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import "./Productlist.css";
import Action from "../Redux/Action";
const Home = ({cartItems,setCartItems}) => {

  // <------------------------------------------------------------>
  const { products } = useSelector(state => state.items)
  const dispatch = useDispatch()
  useEffect(() => {

    dispatch(Action())

  }, [dispatch])

const addtocart = (item) => {
  let ispresent = false;

  cartItems.forEach((product) => {
    if (item._id === product._id) {
      ispresent = true;
    }
  });

  // ✅ Add only if it's NOT present
  if (!ispresent) {
    setCartItems([...cartItems, { ...item, amount: 1 }]);
  } else {
    alert("Item already in cart!");
  }
};

  return (

    <div className="product-container">
    
     
      <div className="product-grid">
        {products?.map((item, ind) => (

          <div className="product-card" key={ind}>

            <img src={item.img} alt='' className="product-image" />

            <div className="product-info">
              <h3 className="product-name">{item.name}</h3>
              <p className="product-desc">{item.desc}</p>
              <p className="product-category">Category: {item.category}</p>
              <p className="product-price">₹{item.price}</p>
              <div className="rating">
                ⭐ {item.rating} ({item.review} reviews)
              </div>
            </div>

            <button className='btn btn-dark' onClick={()=>addtocart(item)}>add to cart</button>

          </div>



        ))

        }

      </div>



    </div>

  )
}
export default Home;