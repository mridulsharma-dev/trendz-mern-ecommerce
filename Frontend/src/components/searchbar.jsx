import { ShopContext } from '@/context/ShopContext'
import { assets } from '@/assets/assets'
import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { useLocation } from 'react-router-dom'

const Searchbar = () => {
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const [visible, setVisible] = useState(false)
    const location = useLocation();

    useEffect(() => {
        if (location.pathname.includes('collection')) {
            setVisible(true)
        } else {
            setVisible(false)
        }
    }, [location])

    return showSearch && visible ? (
        <div className='border-t border-b bg-white text-center transition-all duration-300'>
            <div className='inline-flex items-center justify-center border border-gray-300 px-5 py-2 mx-5 my-5 rounded-full w-3/4 sm:w-1/2 bg-gray-50'>
                <input 
                    type="text" 
                    placeholder='Search our collection...' 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    className="flex-1 bg-inherit text-sm outline-none text-gray-700 tracking-wide"
                />
                <img src={assets.search_icon} alt="Search" className='w-4 ml-2 opacity-60' />
            </div>
         
            <img 
                onClick={() => setShowSearch(false)} 
                src={assets.cross_icon} 
                alt="Close" 
                className='inline w-3 cursor-pointer hover:scale-125 transition-transform opacity-70'
            />
        </div>
    ) : null
}

export default Searchbar