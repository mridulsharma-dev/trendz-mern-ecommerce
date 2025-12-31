import { assets } from '@/assets/assets'
import React from 'react'

const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center justify-between py-3 px-[4%] bg-white border-b border-gray-100'>
      <img src={assets.logo_2} className='w-[max(10%,80px)]' alt="Trendz Logo" />
      
      <button onClick={()=>setToken('')} 
      className='bg-[#2d2d2d] text-white px-8 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-widest uppercase hover:bg-black transition-all active:scale-95'>
        Logout
      </button>
    </div>
  )
}

export default Navbar