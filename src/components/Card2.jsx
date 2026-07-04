 import React from 'react';
import image1 from '../assets/image1.avif'; // replace with actual image path
import { MdDelete } from "react-icons/md";
 import { useDispatch } from 'react-redux';
import { decrementQty, incrementQty, removeItem } from '../redux/cartSlice';

const Card2 = ({name,id,price,image,qty}) => {
  let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] flex items-center justify-between bg-white p-2 rounded-lg shadow-lg mb-4'>
      
      {/* Image Section */}
      <div className='w-[20%] h-full overflow-hidden rounded-lg'>
        <img src={image} alt="food" className='object-cover w-full h-full rounded-lg' />
      </div>

      {/* Name + Quantity Section */}
      <div className='w-[60%] h-full flex flex-col justify-center px-4'>
        <div className='text-lg text-gray-700 font-semibold mb-2'>{name}</div>
        <div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400 text-xl'>
          <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400' onClick={()=>{dispatch(decrementQty(id))}}>-</button>
          <span className='text-lg w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-500'>{qty}</span>
          <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400' onClick={()=>{
            dispatch(incrementQty(id))
          }}>+</button>
        </div>
      </div>

      {/* Price + Delete Button Section */}
      <div className='w-[20%] h-full flex flex-col justify-start items-end gap-6'>
        <span className='text-green-600 font-semibold text-lg'>Rs 399/-</span>
        <MdDelete className='text-red-500 text-2xl cursor-pointer' onClick ={()=>dispatch(removeItem(id))} />
      </div>
    </div>
  );
};

export default Card2;
