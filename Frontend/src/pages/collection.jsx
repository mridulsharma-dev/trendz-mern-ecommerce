import { assets } from '@/assets/assets'
import Productitem from '@/components/productitem'
import Title from '@/components/Title'
import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'

const Collection = () => {
  const { products,search,showSearch} = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [SubCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(category.filter(item => item !== e.target.value));
    } else {
      setCategory([...category, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (SubCategory.includes(e.target.value)) {
      setSubCategory(SubCategory.filter(item => item !== e.target.value));
    } else {
      setSubCategory([...SubCategory, e.target.value]);
    }
  }

  const applyFilter = () => {
    let productCopy = products.slice();
    
    if(showSearch &&search){
      productCopy=productCopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if (category.length > 0) {
      productCopy = productCopy.filter(item =>
        category.includes(item.category)
      );
    }

    if (SubCategory.length > 0) {
      productCopy = productCopy.filter(item =>
        SubCategory.includes(item.subCategory)
      );
    }

    setFilterProducts(productCopy);
  }

  const sortProduct = () => {
    let fpcopy = filterProducts.slice();
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpcopy.sort((a, b) => a.price - b.price));
        break
      case 'high-low':
        setFilterProducts(fpcopy.sort((a, b) => b.price - a.price));
        break
      default:
        applyFilter();
        break;
    }
  }

  useEffect(() => {
    applyFilter();
  }, [category, SubCategory,search,showSearch,products])

  useEffect(() => {
    sortProduct();
  }, [sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-5 sm:gap-10 pt-10 border-t border-gray-200 bg-white'>

      {/* Filters */}
      <div className='min-w-60'>
        <p
          className='my-2 text-xl flex items-center cursor-pointer gap-2 text-gray-900 font-medium'
          onClick={() => setShowFilter(!showFilter)}
        >
          FILTERS
          <img 
            src={assets.dropdown_icon} 
            className={`h-3 sm:hidden transition-transform duration-200 ${showFilter ? 'rotate-90' : ''}`} 
            alt="dropdown" 
          />
        </p>

        {/* Category Filter */}
        <div className={`border border-gray-200 pl-5 py-4 mt-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium text-gray-900'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700'>
            {['Men', 'Women', 'Kids'].map(cat => (
              <label key={cat} className='flex gap-2 items-center cursor-pointer'>
                <input 
                  type='checkbox' 
                  value={cat} 
                  onChange={toggleCategory} 
                  className='w-4 h-4 accent-gray-800' 
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Subcategory Filter */}
        <div className={`border border-gray-200 pl-5 py-4 mt-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium text-gray-900'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700'>
            {['Topwear', 'Bottomwear', 'Winterwear'].map(sub => (
              <label key={sub} className='flex gap-2 items-center cursor-pointer'>
                <input 
                  type='checkbox' 
                  value={sub} 
                  onChange={toggleSubCategory} 
                  className='w-4 h-4 accent-gray-800' 
                />
                {sub}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4 items-center'>
          <Title text1={'ALL'} text2={'COLLECTION'} />
          <select 
            onChange={(e) => setSortType(e.target.value)} 
            className='border-2 border-gray-300 bg-white text-gray-900 text-sm px-2 py-1 rounded'
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low-High</option>
            <option value="high-low">Sort by: High-Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.map((item) => (
            <Productitem 
              key={item._id} 
              name={item.name} 
              id={item._id} 
              price={item.price} 
              image={item.image} 
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection
