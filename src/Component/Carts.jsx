import React, { useEffect, useState } from 'react'
import "./Carts.css";
import StripeCheckout from 'react-stripe-checkout'
import { useNavigate } from 'react-router-dom';

const Card = ({ cartItems, setCartItems }) => {
  const [price, setPrice] = useState(0);
const [count, setcount] = useState(cartItems.length);
  const navigate = useNavigate();
  const totalprice = () => {
    let sum = 0;
    cartItems.forEach((item) => {
      sum += item.amount * item.price;
    });
    setPrice(sum);
  };

  useEffect(() => {
    totalprice();
  });

  const incr = (item, i) => {
    let ind = 1;
    cartItems.forEach((data, index) => {
      if (data._id === item._id) {
        ind = index;
      }
    });
    const a = [...cartItems];
    if (i === -1 && a[ind].amount <= 1) {
      return;
    }
    a[ind].amount += i;
    setCartItems(a);
  };
//  const incr = (item, change) => {
//     const updatedCart = cartItems.map((cartItem) =>
//       cartItem._id === item._id
//         ? {
//             ...cartItem,
//             amount:
//               change === -1 && cartItem.amount <= 1
//                 ? 1
//                 : cartItem.amount + change,
//           }
//         : cartItem
//     );
//     setCartItems(updatedCart);
//   };
  const remove = (id) => {
    var update = cartItems.filter((item) => item._id !== _id);
    setCartItems(update);
    setcount(update.length);
  };
   const token = (token) => {
    console.log(token);
    alert("Payment Successful!");
  };


  return (
    <>
      {cartItems.length === 0 ? (
        <p className="empty-msg">No item in cart</p>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div className="cart-details">
              <h4>{item.name}</h4>
              <small>{item.description}</small>

              <div className="cart-price">
                <span>Rs {item.price*item.amount}</span>
              </div>

              <div className="cart-actions">
                <button onClick={() => incr(item, -1)}>-</button>
                <span className="qty">{item.amount}</span>
                <button onClick={() => incr(item, 1)}>+</button>
                <button className="remove-btn" onClick={() => remove(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <div className="cart-total">
        <span>Total Price of your Cart</span>
        <span>Rs {price.toFixed(2)}</span>
      </div>


      <div className="checkout-section">
  <p className="checkout-total">
    Total Price of Your Cart: <span>Rs {price}</span>
  </p>

  <StripeCheckout
    token={token}
    stripeKey="pk_test_51NqsGdSEnDx41uiAy91YixIr2Oa4csspmLIFWFuYRsQmQDnUQfqUi78bCNTmIm8gmdAePgxV4LvW4a4BR3aASFfu00kVsnIvNN"
    amount={price * 100}
    name="shopping cart"
    currency="INR"
  >
    <button className="btn order-btn">Place Your Order</button>
  </StripeCheckout>

  <button
    className="btn back-btn"
    onClick={() => navigate('/')}
  >
    Back to home
  </button>
</div>

    </>
  );
};

export default Card;
