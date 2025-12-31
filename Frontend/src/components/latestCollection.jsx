import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import Title from './Title';
import Productitem from './productitem';

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latest, setLatest] = useState([]);

    useEffect(() => {
        // Taking the first 10 products to display as the newest arrivals
        setLatest(products.slice(0, 10))
    }, [products]) 

    return (
        <div className='my-10 px-4 sm:px-8'>
            <div className='text-center py-10 text-3xl'>
                <Title text1={'NEW'} text2={'ARRIVALS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 font-light mt-3'>
                    Experience the Trendz aesthetic: A curated selection of modern silhouettes and timeless essentials. 
                    From high-fashion editorial pieces to your next favorite knitwear, explore the latest in effortless style.
                </p>
            </div>

            {/* Product Grid */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10'>
                {
                    latest.map((item, index) => (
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

export default LatestCollection