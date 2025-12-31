import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import Productitem from './productitem'

const Relatedproduct = ({ category, subCategory }) => {

  const { products } = useContext(ShopContext)
  const [related, setRelated] = useState([])

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice()

      productsCopy = productsCopy.filter(item => item.category === category)
      productsCopy = productsCopy.filter(item => item.subCategory === subCategory)

      setRelated(productsCopy.slice(0, 5))
    }
  }, [products, category, subCategory])

  return (
    <div className='my-24 px-4 sm:px-8'>
    
      <div className='text-center text-3xl py-10'>
        <Title text1={'RELATED'} text2={'PRODUCTS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 font-light mt-3'>
          Complete the look. Discover pieces from our collection that pair perfectly with your selection.
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10'>
        {related.map((item) => (
          <Productitem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  )
}

export default Relatedproduct