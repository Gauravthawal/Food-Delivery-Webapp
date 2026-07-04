 import React from 'react';
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { GiShoppingBag } from "react-icons/gi";
import { useSelector } from 'react-redux';

const Nav = ({ searchText, setSearchText, setshowCart }) => {
  let items = useSelector(state=>state.cart)
  // console.log(items);
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 bg-white shadow-md'>
      <div className='w-[60px] h-[60px] bg-green-100 rounded-full flex justify-center items-center text-3xl text-green-600'>
        <MdFastfood />
      </div>

      <div className='flex items-center w-2/3 bg-gray-100 px-4 py-2 rounded-full'>
        <IoSearch className='text-xl text-gray-500' />
        <input
          type='text'
          placeholder='Search your dish...'
          className='bg-transparent outline-none px-2 w-full'
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div
        className='w-[60px] h-[60px] bg-green-100 rounded-full flex justify-center items-center text-2xl text-green-600 cursor-pointer'
        onClick={()=>setshowCart(true)}
      >
        <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>{items.length}</span><GiShoppingBag />
      </div>
    </div>
  );
};

export default Nav;
