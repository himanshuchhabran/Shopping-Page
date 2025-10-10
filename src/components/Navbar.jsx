import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row justify-between mx-3 items-center'>
      <NavLink to="/">
           <p className='text-2xl font-semibold'>Shopping Page</p>
      </NavLink>
   

      <div className='flex items-center gap-4'>
        <NavLink to="/">
            <p className='text-xl font-semibold'>Home</p>
        </NavLink>

        <NavLink to="/cart">
          <FaShoppingCart/>
        </NavLink>
      
        
      </div>

    </div>
  )
}

export default Navbar