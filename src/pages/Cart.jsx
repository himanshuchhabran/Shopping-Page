import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem';
import { useState } from 'react';

const Cart = () => {
  const {cart} = useSelector((state)=> state);
  const {totalAmount,setTotalAmount} = useState(0);

  useEffect(()=>{
    setTotalAmount( cart.reduce((acc,curr)=> acc + curr.price,0));
  },[cart])
  return (
    <div>
        {
          cart.length>0 ?
          (<div>

            <div>
              {cart.map((item,index)=>{
                return <CartItem  key={item.id} item={item} itemIndex={index}/>
              })}
              </div> 

              <div>
              
              <div>Your Cart</div>
              <div>Summary</div> 
              <p>

                <span>Total Item: {cart.length}</span>
              </p>

              </div>

              <div>
                <p>Total Amount: ${totalAmount}</p>
                <button>Check out now</button>
              </div>

          </div>):
          (
          <div>
          <div>Cart is empty</div>
            <Link to={"/"}>
            <button>Shop Now</button>
            </Link>
          </div>
          
          )
        }
    </div>
  )
}

export default Cart