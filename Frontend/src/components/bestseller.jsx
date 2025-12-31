import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import Title from './Title';
import Productitem from './productitem';

const Bestseller = () => {
    const { products } = useContext(ShopContext);
    const [bestseller, setBestseller] = useState([]);
  useEffect(() => {
    if (!products || !Array.isArray(products)) return; 
    const bestProduct = products.filter((item) => item.bestseller);
    setBestseller(bestProduct.slice(0, 5));
}, [products]);

    return (
        <div className='my-10 px-4 sm:px-8'>
            <div className='text-center text-3xl py-10'>
                <Title text1={'BEST'} text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 font-light mt-3'>
                    The Trendz hall of fame. Discover the most-coveted pieces that our community 
                    is wearing right now. Proven styles, premium quality, and timeless appeal.
                </p>
            </div>

            {/* Rendering products  */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10'>
                {
                    bestseller.map((item, index) => (
                        <Productitem 
                            key={index} 
                            id={item._id} 
                            image={item.image} 
                            name={item.name} 
                            price={item.price} 
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default Bestseller