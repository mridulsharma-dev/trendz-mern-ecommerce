import { assets } from '@/assets/assets'
import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-900 text-gray-400'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-15 text-sm px-6 pt-10'>
        <div>
            
            <img src={assets.Logo_2} className='mb-5 w-28 mt-2' alt="Trendz Logo" />
            <p className='w-full md:w-2/3 leading-relaxed'>
                Trendz is a curated fashion destination for those who seek a balance between bold statements and timeless minimalist comfort. We redefine modern style with quality essentials designed for your everyday lifestyle.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5 text-white'>COMPANY</p>
            <ul className='flex flex-col gap-1'>
                <li className='hover:text-white cursor-pointer transition-colors'>Home</li>
                <li className='hover:text-white cursor-pointer transition-colors'>About Us</li>
                <li className='hover:text-white cursor-pointer transition-colors'>Delivery</li>
                <li className='hover:text-white cursor-pointer transition-colors'>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5 text-white'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1'>
                <li className='hover:text-white'>+91 987-756-5767</li>
                <li className='hover:text-white cursor-pointer'>support@trendz.com</li>
            </ul>
        </div>
      </div>

      <div>
        <hr className='border-gray-800' />
        <p className='py-5 text-sm text-center text-gray-500'>
          © 2024 Trendz.com — All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer