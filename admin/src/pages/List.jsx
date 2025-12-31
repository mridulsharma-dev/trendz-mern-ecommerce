import { backendUrl, currency } from '@/App'
import axios from 'axios'
import { toast } from 'react-toastify'
import React, { useEffect, useState } from 'react'
const List = ({ token }) => {
  console.log("list component loads ")
  const [list, setList] = useState([])

  const fetchList = async () => {
    console.log('fetchList called')

    try {
      const response = await axios.get(
        backendUrl + '/api/product/list',
        {
          headers: {
            token: token
          }
        }
      )

      console.log('API response:', response.data)

      if (response.data.success) {
        setList(response.data.products)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log('API error:', error)
      toast.error(error.message)
    }
  }


   const removeProduct=async(id)=>{
    try {
      const response=await axios.post(backendUrl+"/api/product/remove",{id},{headers:{token}})
      if(response.data.success){
        toast.success(response.data.message)
        await fetchList();
      }else{
        toast.error(response.data.message)
      }
    } catch (error) {

      toast.error(error.message)
      
    }
   }

  useEffect(() => {
    console.log('useEffect running')
    fetchList();
  }, [])
  return (
    <>
      <p className='mb-2'>All Products List</p>

      <div className='flex flex-col gap-2'>
        {/* { list table title} */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className='text-center'>Action</b>
        </div>

        {/* {Product list } */}
        {
          list.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm"
            >
              <img
                src={item.image[0]}
                className="w-12 h-12 object-cover"
                alt=""
              />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{currency}{item.price}</p>
              <p onClick={()=>removeProduct(item._id)} className="text-right md:text-center cursor-pointer text-lg">X</p>
            </div>
          ))
        }

      </div>
    </>
  )
}

export default List
