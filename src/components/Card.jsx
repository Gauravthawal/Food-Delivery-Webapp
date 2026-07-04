 import React from 'react';
import { LuLeafyGreen } from 'react-icons/lu';
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const Card = ({ name, image, id,price, type, onAddToCart }) => {
  let dispatch = useDispatch()
  return (
    <div className='w-[250px] h-[370px] bg-white rounded-lg shadow-md flex flex-col overflow-hidden'>
      <div className='h-[55%] w-full'>
        <img src={image} alt={name} className='w-full h-full object-cover' />
      </div>

      <div className='flex flex-col justify-between p-3 h-[45%]'>
        <div>
          <h3 className='text-lg font-semibold'>{name}</h3>
          <div className='text-green-600 font-bold text-sm mt-1'>₹{price}/-</div>
          <div className='flex items-center text-sm text-gray-600 mt-1'>
            <LuLeafyGreen className={type === 'veg' ? 'text-green-600 mr-1' : 'text-red-600 mr-1'} />
            {type === 'veg' ? 'veg' : 'non-veg'}
          </div>
        </div>

        <button
  className='mt-3 bg-green-200 text-green-800 font-semibold py-1 px-2 rounded-md hover:bg-green-300 transition-all'
  onClick={() => {
    dispatch(AddItem({ id, name, price, image, qty: 1 }));
    toast.success("Item added");
  }}
>
  Add to dish
</button>

      </div>
    </div>
  );
};

export default Card;
