import Title from '@/components/Title'
import { ShopContext } from '@/context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'

const Orders = () => {
  const { backendURL, token, currency } = useContext(ShopContext)
  const [orderData, setOrderData] = useState([])

  const loadOrderData = async () => {
    try {
      if (!token) {
        return
      }

      const response = await axios.post(
        backendURL + "/api/order/userorders",
        {},
        { headers: { token } }
      )

      if (response.data.success) {
        let allOrdersItems = []

        response.data.orders.map((order) => {
          order.item.map((item) => {
            item.status = order.status
            item.payment = order.payment
            item.paymentMethod = order.paymentMethod
            item.date = order.date
            allOrdersItems.push(item)
          })
        })

        setOrderData(allOrdersItems.reverse())
      }

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData.map((item, index) => (
          <div
            key={index}
            className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center gap-6'
          >
            {/* LEFT */}
            <div className='flex items-start gap-6 text-sm flex-1'>
              <img src={item.image[0]} className='w-16 sm:w-20' alt="" />

              <div>
                <p className='text-base font-medium'>{item.name}</p>

                <div className='flex items-center gap-3 mt-1 text-base text-gray-700'>
                  <p>{currency}{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Size: {item.size}</p>
                </div>

                <p>
                  Date:
                  <span className='text-gray-400'>
                    {' '}{new Date(item.date).toDateString()}
                  </span>
                </p>

                <p>
                  Payment:
                  <span className='text-gray-400'>
                    {' '}{item.payment ? 'Paid' : 'Pending'}
                  </span>
                </p>
              </div>
            </div>

            {/* STATUS */}
            <div className='flex items-center gap-2'>
              <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
              <p className='text-sm'>{item.status}</p>
            </div>

            {/* ACTION */}
            <button
              onClick={loadOrderData}
              className='border px-4 py-2 text-sm font-medium rounded-sm'
            >
              Track order
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
