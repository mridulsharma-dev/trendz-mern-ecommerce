import React, { useState, useContext } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '@/context/ShopContext'

const Navbar = () => {
    const [visible, setvisible] = useState(false)

    // ✅ ADDED (ONLY THIS STATE)
    const [profileOpen, setProfileOpen] = useState(false)

    const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext)

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems('')

        // ✅ CLOSE DROPDOWN AFTER LOGOUT
        setProfileOpen(false)
    }

    return (
        <div className='flex items-center justify-between py-5 px-6 sm:px-10 font-medium bg-white border-b border-gray-100'>

            {/* Brand Logo */}
            <div>
                <Link to="/">
                    <img src={assets.Logo_2} className='w-32' alt="Trendz Logo" />
                </Link>
            </div>

            {/* Navigation Links */}
            <ul className='hidden sm:flex gap-8 text-gray-700 text-sm tracking-widest uppercase'>
                <NavLink to="/" className='flex flex-col items-center gap-1 group'>
                    <p>Home</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-[.active]:block' />
                </NavLink>
                <NavLink to="/collection" className='flex flex-col items-center gap-1 group'>
                    <p>Collection</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-[.active]:block' />
                </NavLink>
                <NavLink to="/about" className='flex flex-col items-center gap-1 group'>
                    <p>About</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-[.active]:block' />
                </NavLink>
                <NavLink to="/contact" className='flex flex-col items-center gap-1 group'>
                    <p>Contact</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-[.active]:block' />
                </NavLink>
            </ul>

            {/* Action Icons */}
            <div className='flex items-center gap-6'>
                <img
                    onClick={() => setShowSearch(true)}
                    src={assets.search_icon}
                    className='w-5 cursor-pointer hover:opacity-60 transition-opacity'
                    alt="Search"
                />

                {/* ✅ PROFILE DROPDOWN (FIXED FOR MOBILE) */}
                <div className='relative'>
                    <img
                        src={assets.profile_icon}
                        className='w-5 cursor-pointer hover:opacity-60 transition-opacity'
                        alt="Profile"
                        onClick={() => {
                            if (!token) {
                                navigate("/login")
                            } else {
                                setProfileOpen(prev => !prev)
                            }
                        }}
                    />

                    {token && profileOpen && (
                        <div className='absolute right-0 pt-4 z-50'>
                            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-white shadow-xl text-gray-500 rounded border border-gray-50 text-sm'>
                                <p className='cursor-pointer hover:text-black transition-colors'>My Profile</p>
                                <p
                                    onClick={() => {
                                        navigate('/orders')
                                        setProfileOpen(false)
                                    }}
                                    className='cursor-pointer hover:text-black transition-colors'
                                >
                                    Orders
                                </p>
                                <p
                                    onClick={logout}
                                    className='cursor-pointer hover:text-black transition-colors'
                                >
                                    Logout
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <Link to="/cart" className="relative inline-block hover:opacity-60 transition-opacity">
                    <img src={assets.cart_icon} className="w-5" alt="Cart" />
                    <p className="absolute -bottom-1 -right-1 w-4 h-4 flex items-center justify-center 
                    bg-black text-white text-[8px] rounded-full">
                        {getCartCount()}
                    </p>
                </Link>

                <img
                    onClick={() => setvisible(true)}
                    src={assets.menu_icon}
                    className='w-5 cursor-pointer sm:hidden'
                    alt="Menu"
                />
            </div>

            {/* Sidebar menu for small screens */}
            <div className={`fixed top-0 right-0 h-full bg-white shadow-2xl z-50 transform transition-all duration-300 overflow-hidden
                 ${visible ? 'w-64' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div
                        onClick={() => setvisible(false)}
                        className='flex items-center gap-4 p-6 cursor-pointer border-b border-gray-100'
                    >
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
                        <p className='uppercase tracking-widest text-sm'>Back</p>
                    </div>

                    <NavLink to="/" className="p-4 pl-10 border-b border-gray-50 hover:bg-gray-50 uppercase text-sm tracking-widest" onClick={() => setvisible(false)}>Home</NavLink>
                    <NavLink to="/collection" className="p-4 pl-10 border-b border-gray-50 hover:bg-gray-50 uppercase text-sm tracking-widest" onClick={() => setvisible(false)}>Collection</NavLink>
                    <NavLink to="/about" className="p-4 pl-10 border-b border-gray-50 hover:bg-gray-50 uppercase text-sm tracking-widest" onClick={() => setvisible(false)}>About</NavLink>
                    <NavLink to="/contact" className="p-4 pl-10 border-b border-gray-50 hover:bg-gray-50 uppercase text-sm tracking-widest" onClick={() => setvisible(false)}>Contact</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar
