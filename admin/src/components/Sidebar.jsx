import { assets } from '@/assets/assets'
import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r border-gray-300 bg-white'>
      <div className='flex flex-col gap-4 pt-10 pl-[20%] text-[13px] tracking-widest uppercase font-medium'>
        
        {/* Add Items Link */}
        <NavLink 
          to="/add" 
          className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l-md hover:bg-gray-50 transition-colors'
        >
          <img src={assets.add_icon} className='w-5 h-5' alt="Add" />
          <p className='hidden md:block'>Add items</p>
        </NavLink>

        {/* List Items Link */}
        <NavLink 
          to="/list" 
          className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l-md hover:bg-gray-50 transition-colors'
        >
          <img src={assets.order_icon} className='w-5 h-5' alt="List" />
          <p className='hidden md:block'>List items</p>
        </NavLink>

        {/* Orders Link */}
        <NavLink 
          to="/orders" 
          className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l-md hover:bg-gray-50 transition-colors'
        >
          <img src={assets.order_icon} className='w-5 h-5' alt="Orders" />
          <p className='hidden md:block'>Orders</p>
        </NavLink>

      </div>
    </div>
  )
}

export default Sidebar