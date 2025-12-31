import { ShopContext } from '@/context/ShopContext'
import React, { useContext } from 'react'
import { Link } from 'react-router-dom';

const Productitem = ({id,image,name,price}) => {
    const {currency}=useContext(ShopContext);
  return (
    <div>
       <Link className='text-gray-700 cursor-pointer' to={`/products/${id}`}>
       <div className='overflow-hidden'>
        <img src={image[0]} className='hover:scale-110 transition-transform duration-300 ease-in-out' alt="" /></div></Link>
        <p className='pt-3 pb-1 text-sm'>{name}</p>
        <p className='font-medium text-sm'>{currency}{price}</p>

      
    </div>
  )
}

export default Productitem
