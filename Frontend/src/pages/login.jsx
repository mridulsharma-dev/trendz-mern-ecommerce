import { ShopContext } from '@/context/ShopContext'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import {  useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {

  const [currentState, setCurrentState] = useState('Login')
  const { token, setToken, backendURL } = useContext(ShopContext)
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const navigate=useNavigate();
  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendURL + "/api/user/register", { name, email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        } else {
          toast.error(response.data.message)
        }
      } else {
        const response = await axios.post(backendURL + "/api/user/login", { email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        } else
          toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white">

      <form onSubmit={onSubmitHandler} className="w-[90%] sm:max-w-[420px] border border-gray-200 p-8 rounded-md shadow-sm">

        {/* Heading */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <p className="text-3xl font-medium tracking-wide">
            {currentState}
          </p>
          <span className="h-[2px] w-10 bg-gray-800"></span>
        </div>

        {/* Name (only for Sign Up) */}
        {currentState !== 'Login' && (
          <input onChange={(e) => setName(e.target.value)} value={name}
            type="text"
            placeholder="Full Name"
            className="w-full mb-4 px-4 py-2.5 border border-gray-300 rounded-sm focus:outline-none focus:border-black"
            required
          />
        )}

        {/* Email */}
        <input onChange={(e) => setEmail(e.target.value)} value={email}
          type="email"
          placeholder="Email Address"
          className="w-full mb-4 px-4 py-2.5 border border-gray-300 rounded-sm focus:outline-none focus:border-black"
          required
        />

        {/* Password */}
        <input onChange={(e) => setPassword(e.target.value)} value={password}
          type="password"
          placeholder="Password"
          className="w-full mb-2 px-4 py-2.5 border border-gray-300 rounded-sm focus:outline-none focus:border-black"
          required
        />

        {/* Actions */}
        <div className="flex justify-between items-center text-sm text-gray-600 mt-2">
          <p className="cursor-pointer hover:text-black">
            Forgot your password?
          </p>

          {currentState === 'Login' ? (
            <p
              onClick={() => setCurrentState('Sign Up')}
              className="cursor-pointer hover:text-black"
            >
              Create account
            </p>
          ) : (
            <p
              onClick={() => setCurrentState('Login')}
              className="cursor-pointer hover:text-black"
            >
              Login
            </p>
          )}
        </div>

        {/* Button */}
        <button
          className="w-full mt-6 bg-black text-white py-2.5 text-sm tracking-wide hover:bg-gray-800 transition"
        >
          {currentState === 'Login' ? 'LOGIN' : 'SIGN UP'}
        </button>

      </form>
    </div>
  )
}

export default Login
