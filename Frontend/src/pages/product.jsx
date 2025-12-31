import { assets } from '@/assets/assets';
import Relatedproduct from '@/components/relatedproduct';
import { ShopContext } from '@/context/ShopContext';
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null
      }
    })
  }

  useEffect(() => {
    setProductData(false)
    setImage('')
    setSize('')
    fetchProductData();
  }, [productId])

  return productData ? (
    <div className="border-t pt-10">
      <div className="flex flex-col sm:flex-row gap-8">

        {/* LEFT SIDE: Images */}
        {/* LEFT SIDE: Images */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-[50%]">

          {/* Thumbnails */}
          <div className="flex flex-row sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
            {productData.image.map((item, index) => (
              <img
                key={index}
                src={item}
                onClick={() => setImage(item)}
                className="w-16 h-20 object-cover cursor-pointer border"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="w-full sm:flex-1">
            <img
              src={image}
              className="w-full max-h-[420px] object-contain"
            />
          </div>

        </div>

        {/* RIGHT SIDE: Product Info */}
        <div className="sm:w-[50%]">
          <h1 className="text-2xl font-medium">{productData.name}</h1>

          <div className="flex items-center gap-1 mt-2">
            <img className="w-3" src={assets.star_icon} />
            <img className="w-3" src={assets.star_icon} />
            <img className="w-3" src={assets.star_icon} />
            <img className="w-3" src={assets.star_icon} />
            <img className="w-3" src={assets.star_dull_icon} />
            <p className='pl-2'>(455)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-4 text-l'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-6'>
            <p className='font-semibold'>Select Size</p>
          </div>
          <div className='flex gap-3 '>
            {productData.sizes.map((item, index) => (
              <button onClick={() => setSize(item)} key={index} className={`border py-1 px-3 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}>{item}</button>
            ))}
          </div>
          <button onClick={() => addToCart(productData._id, size)} className='  bg-black text-white mt-4 px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5'></hr>
          <div className=' mt-2 text-sm text-gray-500 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash On Delivery Is Available</p>
            <p> Easy Return Policy Within 7 Days</p>
          </div>
        </div>

      </div>

      {/* {description and review section } */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews(455)</p>
        </div>
        <div className='flex flex-col gap-4  px-6 py-6 text-sm text-gray-500'>
          <p>Crafted with premium-quality fabric, this product ensures comfort,
            durability, and a modern fit suitable for everyday wear.</p>

          <p>
            Perfect for casual outings, office wear, and special occasions.
          </p>
        </div>

      </div>

      {/* {display related product} */}

      <Relatedproduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : <div className="opacity-0"></div>

}

export default Product
