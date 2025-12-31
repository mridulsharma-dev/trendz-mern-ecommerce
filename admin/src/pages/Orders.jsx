import { backendUrl, currency } from '@/App'
import { assets } from '@/assets/assets'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([])

  const fetchAllOrders = async () => {
    if (!token) {
      return null
    }
    try {
      const response = await axios.post(
        backendUrl + '/api/order/list',
        {},
        { headers: { token } }
      )

      if (response.data.success) {
        setOrders(response.data.orders.reverse())
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
 const statusHandler=async(e,orderId)=>{
 try {
   const response=await axios.post(backendUrl+"/api/order/status",{orderId,status:e.target.value},{headers:{token}})
   if(response.data.success){
    await fetchAllOrders()
   }
  } catch (error) {
   toast.error(error.message)
 }
 }
  useEffect(() => {
    fetchAllOrders()
  }, [token])

  return (
    <div>
      <h3>Order Page</h3>

      {orders.map((order, index) => (
        <div
          key={index}
          className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2.5fr_1.5fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700"
        >
          {/* COLUMN 1: IMAGE */}
          <img src={assets.parcel_icon} className='w-12' alt="parcel" />

          {/* COLUMN 2: PRODUCT + USER DETAILS */}
          <div>
            {(order.item || []).map((product, idx) => (
              <p className='py-0.5' key={idx}>
                {product.name} x {product.quantity}
                <span> ({product.size})</span>
              </p>
            ))}

            <p className="mt-2">
              <strong>Name:</strong>{' '}
              {order.address?.firstName + ' ' + order.address?.lastName}
            </p>

            <p>
              <strong>Address:</strong> {order.address?.street}
            </p>

            <p>
              {order.address?.city}, {order.address?.state},{' '}
              {order.address?.country} - {order.address?.zipcode}
            </p>

            <p>
              <strong>Phone:</strong> {order.address?.phone}
            </p>
          </div>

          {/* COLUMN 3: ORDER INFO */}
          <div>
            <p>
              <strong>Items:</strong> {order.item?.length}
            </p>

            <p>
              <strong>Method:</strong> {order.paymentMethod}
            </p>

            <p>
              <strong>Payment:</strong>{' '}
              {order.payment ? 'Done' : 'Pending'}
            </p>

            <p>
              <strong>Date:</strong>{' '}
              {new Date(order.date).toLocaleDateString()}
            </p>
          </div>

          {/* COLUMN 4: AMOUNT */}
          <p className="font-semibold">
            {currency}{order.amount}
          </p>

          {/* COLUMN 5: STATUS */}
          <select onChange={(e)=>statusHandler(e,order._id)} value={order.status}  className="border border-gray-300 p-2 rounded">
            <option value="Order Placed">Order Placed</option>
            <option value="Packing">Packing</option>
            <option value="Shipped">Shipped</option>
            <option value="Out For Delivery">Out For Delivery</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      ))}
    </div>
  )
}

export default Orders
