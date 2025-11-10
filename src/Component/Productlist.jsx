// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Productlist.css"; // external CSS file

// function Productlist() {
//   const [products, setProducts] = useState([]);

//  useEffect(() => {
//  fatchdata()

// }, []);

// const fatchdata = async () =>{
//      const res = await axios.get("http://localhost:8067/getProduct")

//       console.log("API response:", res);
//       setProducts(res.data)
//     //   setProducts(res);
//       console.log(res)
//       console.log(products)
// }


//   return (
//     <div className="product-container">
//       <h1 className="title">🛍️ Product List</h1>
//       <div className="product-grid">
//         {products.map((item) => (
//           <div className="product-card" key={item.id}>
//             <img src={item.img} alt={item.name} className="product-image" />
//             <div className="product-info">
//               <h3 className="product-name">{item.name}</h3>
//               <p className="product-desc">{item.desc}</p>
//               <p className="product-category">Category: {item.category}</p>
//               <p className="product-price">₹{item.price}</p>
//               <div className="rating">
//                 ⭐ {item.rating} ({item.review} reviews)
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Productlist;

// <-----------------------------------------------this is using redux methiod----------------->

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import "./Productlist.css";
import Action from "../Redux/Action";
const Productlist = ({cartItems,setCartItems}) => {

  // <------------------------------------------------------------>
  const { products } = useSelector(state => state.items)
  const dispatch = useDispatch()
  useEffect(() => {

    dispatch(Action())

  }, [dispatch])

// const addtocart = (item) => {
//   let ispresent = false;

//   cartItems.forEach((product) => {
//     if (item._id === product._id) {
//       ispresent = true;
//     }
//   });


//   if (!ispresent) {
//     setCartItems([...cartItems, { ...item, amount: 1 }]);
//   } 
// };
 const addtocart= (item) => {
    const itemIndex = cartItems.findIndex(
      (product) => product._id === item._id
    );

    if (itemIndex !== -1) {
      const updatedCart = [...cartItems];
      updatedCart[itemIndex].amount += 1;
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...item, amount: 1 }]);
    }
  };

  return (

    <div className="product-container">
    
      <h1 className="title">🛍️ Product List</h1>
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
export default Productlist;