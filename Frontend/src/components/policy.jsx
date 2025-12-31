import { assets } from '@/assets/assets'
import React from 'react'

const Policy = () => {
  return (
    <div className='bg-white flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs md:text-base text-gray-700'>
      <div>
        <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold uppercase tracking-widest text-sm'>Easy Exchange Policy</p>
        <p className='text-gray-400 font-light mt-1'>We offer a seamless, hassle-free exchange process.</p>
      </div>
      <div>
        <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold uppercase tracking-widest text-sm'>7 Days Return Policy</p>
        <p className='text-gray-400 font-light mt-1'>Return your items within 7 days for a full refund.</p>
      </div>
      <div>
        <img src={assets.support_img} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold uppercase tracking-widest text-sm'>Best Customer Support</p>
        <p className='text-gray-400 font-light mt-1'>Our dedicated team is here to help you 24/7.</p>
      </div>
    </div>
  )
}

export default Policy