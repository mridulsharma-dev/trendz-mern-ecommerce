import { backendUrl } from '@/App'
import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'


const Login = ({setToken}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {

        try {
            e.preventDefault();
            const response=await axios.post(backendUrl+'/api/user/admin',{email,password})
          if(response.data.success){
            setToken(response.data.token)
          }else{
 toast.error(response.data.message)
          }
        } catch (error) {
toast.error(error.message)
        }

    }
    return (
        <div className='min-h-screen flex items-center justify-center w-full bg-gray-50'>
            <div className='bg-white shadow-md rounded-lg px-8 py-10 max-w-md w-full border border-gray-100'>
                <h1 className='text-2xl font-semibold tracking-widest uppercase mb-6 text-center text-[#2d2d2d]'>
                    Admin Panel
                </h1>
                <form onSubmit={onSubmitHandler}>
                    <div className='mb-4'>
                        <p className='text-xs font-medium text-gray-700 mb-2 uppercase tracking-wider'>
                            Email Address
                        </p>
                        <input onChange={(e)=>setEmail(e.target.value)}  value={email}
                            className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none focus:border-[#C586A5] transition-all'
                            type="email"
                            placeholder='your@email.com'
                            required
                        />
                    </div>
                    <div className='mb-6'>
                        <p className='text-xs font-medium text-gray-700 mb-2 uppercase tracking-wider'>
                            Password
                        </p>
                        <input onChange={(e)=>setPassword(e.target.value)}  value={password}
                            className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none focus:border-[#C586A5] transition-all'
                            type="password"
                            placeholder='Enter Your Password'
                            required
                        />
                    </div>
                    <button
                        type='submit'
                        className='w-full py-2.5 px-4 rounded-md text-white bg-[#2d2d2d] hover:bg-black uppercase tracking-widest text-sm font-medium transition-all active:scale-95'
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login