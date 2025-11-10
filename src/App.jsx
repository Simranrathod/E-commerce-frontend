
import Nav from './Component/Nav'
import React, { useState } from "react";

import { Routes, Route } from "react-router-dom";
import Home from './Component/Home';
import Signin from './Component/Signin';
import Signup from './Component/Signup';
import Productlist from './Component/Productlist';
import Card from './Component/Carts';
import Adminpanelproduct from './Component/Adminpanelproduct';
import ProductList from './Component/Adminpanellist';

function App() {
    const [cartItems, setCartItems] = useState([]) 
    //   const[count,setcount]=useState(0)
    //   const[search,setSearch]=useState("")
    //     const counting=(item)=>{
    //    setcount(count+1)
    //      setCartItems([...cartItems,item])
    // }
  return (
    <div>
     <Nav cartItems={cartItems}/>
     <Routes>
      <Route path='/' element={<Home cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
      <Route path='/signin' element={<Signin/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/productlist' element={<Productlist cartItems={cartItems} setCartItems={setCartItems}/>} ></Route>
      {/* <Route path='/productlist' element={<Productlist/>}></Route> */}
      <Route path='/carts' element={<Card cartItems={cartItems} setCartItems={setCartItems}/>} ></Route>
      <Route path='/admin' element={<Adminpanelproduct/>}></Route>
         <Route path="/admin/products" element={<ProductList />} />
         

     </Routes>
    </div>
  )
}

export default App