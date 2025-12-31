import { assets } from '@/assets/assets'
import CartTotal from '@/components/cartTotal'
import Title from '@/components/Title'
import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Placeorder = () => {
  const [method, setMethod] = useState('cod')
  const { navigate, backendURL, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setFormData((data) => ({ ...data, [name]: value }))
  }

  const initPay = (order) => {
    console.log("Razorpay Order:", order)

    if (!order || !order.id) {
      toast.error("Invalid Razorpay order")
      return
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Order Payment",
      description: "Order Payment",
      order_id: order.id,

      handler: async (response) => {
        console.log(response)
        try {
          const { data } = await axios.post(backendURL + "/api/order/verifyRazorpay", response, { headers: { token } })
          if (data.success) {
            toast.success("Order Placed Successfully")
            setCartItems({})
            setTimeout(() => {
              navigate('/orders')
            }, 1500)
          }
        } catch (error) {
          toast.error(error)
        }

      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }


  const onSubmitHandler = async (e) => {
    e.preventDefault()

    // --- Build orderItems ---
    let orderItems = []
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        if (cartItems[productId][size] > 0) {
          const itemInfo = structuredClone(
            products.find(product => product._id.toString() === productId)
          )
          if (itemInfo) {
            itemInfo.size = size
            itemInfo.quantity = cartItems[productId][size]
            orderItems.push(itemInfo)
          }
        }
      }
    }

    console.log('Cart Items:', cartItems)
    console.log('Products:', products)
    console.log('Order Items:', orderItems)

    if (orderItems.length === 0) {
      toast.error('Your cart is empty!')
      return
    }

    try {
      const orderData = {
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
        address: formData
      }

      switch (method) {

        // api call for COD
        case 'cod':

          const response = await axios.post(backendURL + '/api/order/place', orderData, { headers: { token } })
          if (response.data.success) {
            toast.success("Order Placed Successfully")
            setCartItems({})
            setTimeout(() => {
              navigate('/orders')
            }, 1500)
          } else {
            toast.error(response.data.message)
          }
          break;

        case 'razorpay':
          const responseRazorpay = await axios.post(backendURL + '/api/order/razorpay', orderData, { headers: { token } })
          if (responseRazorpay.data.success) {
            initPay(responseRazorpay.data.order)
          }
          break;

        default:
          break;
      }

    } catch (error) {
      console.log(error)
      toast.error('Something went wrong! Please try again.')
    }
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={4000} />

      <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-12 pt-5 sm:pt-14 min-h-[80vh] border-t px-4 sm:px-8'>

        {/* --- Left Side: Delivery Information --- */}
        <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
          <div className='text-xl sm:text-2xl my-8'>
            <Title text1={'DELIVERY'} text2={'INFORMATION'} />
          </div>

          <div className='flex gap-3'>
            <input onChange={onChangeHandler} name='firstName' value={formData.firstName} type='text' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='First name' required />
            <input onChange={onChangeHandler} name='lastName' value={formData.lastName} type='text' className='border border-gray-300 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Last name' />
          </div>

          <input onChange={onChangeHandler} name='email' value={formData.email} type='email' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Email address' required />
          <input onChange={onChangeHandler} name='street' value={formData.street} type='text' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Street' required />

          <div className='flex gap-3'>
            <input onChange={onChangeHandler} name='city' value={formData.city} type='text' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='City' required />
            <input onChange={onChangeHandler} name='state' value={formData.state} type='text' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='State' required />
          </div>

          <div className='flex gap-3'>
            <input onChange={onChangeHandler} name='zipcode' value={formData.zipcode} type='number' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Zip-code' required />
            <input onChange={onChangeHandler} name='country' value={formData.country} type='text' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Country' required />
          </div>

          <input onChange={onChangeHandler} name='phone' value={formData.phone} type='number' className='border border-gray-200 rounded-sm py-2 px-3.5 w-full outline-none focus:border-black' placeholder='Phone' required />
        </div>

        {/* --- Right Side: Order Summary & Payment --- */}
        <div className='mt-8 flex-1 sm:max-w-[500px]'>
          <div className='min-w-80'>
            <CartTotal />
          </div>

          <div className='mt-12'>
            <div className='mb-6'>
              <Title text1={'PAYMENT'} text2={'METHOD'} />
            </div>

            {/* Payment Method Selection */}
            <div className='flex gap-3 flex-col lg:flex-row'>
              <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border border-gray-200 p-3 px-4 cursor-pointer hover:bg-gray-50 transition-colors'>
                <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method === "cod" ? "bg-black" : ""}`}></p>
                <p className='text-gray-500 text-xs font-semibold tracking-widest uppercase ml-2'>Cash on Delivery</p>
              </div>

              <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border border-gray-200 p-3 px-4 cursor-pointer hover:bg-gray-50 transition-colors'>
                <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method === "razorpay" ? "bg-black" : ""}`}></p>
                <img src={assets.razorpay_logo} className='w-18' alt="" />
              </div>

            </div>

            <div className='w-full text-end mt-10'>
              <button type='submit'
                className='bg-black text-white px-12 py-4 text-xs tracking-widest uppercase hover:bg-gray-800 transition-all shadow-sm'>
                Place Order
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}

export default Placeorder
