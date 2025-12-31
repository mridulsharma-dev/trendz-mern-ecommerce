import { assets } from '@/assets/assets'
import React from 'react'

const Hero = () => {
    return (
        <div className='flex flex-col sm:flex-row bg-white'>
            
            {/* Hero Left Side - Text Content */}
            <div className='w-full sm:w-1/2 flex items-center justify-center py-12 sm:py-0'>
                <div className='text-[#2d2d2d]'>
                    <div className='flex items-center gap-2 mb-2'>
                        <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
                        <p className='font-light text-xs md:text-sm tracking-widest uppercase'>Trendz Editorial</p>
                    </div>

                    <h1 className='prata-regular text-4xl sm:py-4 lg:text-6xl leading-tight'>
                        Modern <br /> Minimalist
                    </h1>

                    <div className='flex items-center gap-2 mt-2 group cursor-pointer'>
                        <p className='font-semibold text-sm md:text-base tracking-tighter'>SHOP THE COLLECTION</p>
                        <p className='w-8 md:w-11 h-[1px] bg-[#414141] group-hover:w-14 transition-all duration-300'></p>
                    </div>
                </div>
            </div>

            {/* Hero Right Side - Image */}
            <div className='w-full sm:w-1/2 overflow-hidden'>
                <img 
                    src={assets.hero_img} 
                    className='w-full h-full object-cover hover:scale-105 transition-transform duration-700' 
                    alt="Latest Arrivals Hero" 
                />
            </div>
        </div>
    )
}

export default Hero