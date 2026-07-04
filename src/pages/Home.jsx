 import React, { useState, useEffect, useContext } from 'react';
import Nav from '../components/Nav';
import { categories } from '../Category';
import Card from '../components/Card';
import { food_items } from '../Food';
import { ImCross } from "react-icons/im";
import { dataContext } from '../context/UserContext';
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const Home = () => {
  const { showCart, setshowCart } = useContext(dataContext);
  const [filteredItems, setFilteredItems] = useState(food_items);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    let filtered = food_items;

    const search = searchText.toLowerCase().trim();
    const category = selectedCategory.toLowerCase().replace(/_/g, " ").trim();

    if (selectedCategory !== "All") {
      filtered = filtered.filter(item =>
        item.food_category.toLowerCase().replace(/_/g, " ").trim() === category
      );
    }

    if (search !== "") {
      filtered = filtered.filter(item =>
        item.food_name.toLowerCase().includes(search)
      );
    }

    setFilteredItems(filtered);
  }, [selectedCategory, searchText]);

 let items = useSelector(state=>state.cart)

 let subtotal = items.reduce((total,item)=>total+item.price*item.qty,0)
 
 let deliveryFee = 20;
 let taxes=subtotal * 0.5/100;
 let total = Math.floor(subtotal + deliveryFee + taxes) ;

  return (
    <div className='bg-slate-200 min-h-screen relative'>
      <Nav
        searchText={searchText}
        setSearchText={setSearchText}
        showCart={showCart}
        setshowCart={setshowCart}
      />

      {/* Show categories only when not searching */}
      {searchText.trim() === "" && (
        <div className='flex flex-wrap justify-center items-center gap-5 w-full max-w-screen-xl mx-auto px-2 sm:px-5 py-5 pb-8'>
          {categories.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                if (item.name.toLowerCase() === "all") {
                  setSearchText("");
                  setSelectedCategory("All");
                  setFilteredItems(food_items);
                } else {
                  setSelectedCategory(item.name);
                }
              }}
              className={`w-[100px] sm:w-[120px] md:w-[140px] h-[130px] sm:h-[140px] md:h-[150px] 
                          bg-white flex flex-col items-center justify-center gap-3 
                          text-[14px] sm:text-[16px] font-medium text-gray-700 
                          rounded-lg shadow-md cursor-pointer transition-all 
                          ${selectedCategory === item.name ? 'bg-green-300' : 'hover:bg-green-200'}`}
            >
              <div className='text-2xl sm:text-3xl text-green-600'>{item.icon}</div>
              <div className='capitalize'>{item.name.replace("_", " ")}</div>
            </div>
          ))}
        </div>
      )}

      {/* Food Cards */}
      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center'>
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <p className='text-center text-lg text-gray-600 font-semibold py-10'>
            No food found for "{selectedCategory}" and search "{searchText}"
          </p>
        )}
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"}`}>
          <header className='w-full flex justify-between items-center'>
            <span className='text-green-400 text-[18px] font-semibold'>
              Order Items
            </span>
            <ImCross
              className='w-[20px] h-[20px] text-green-400 cursor-pointer hover:text-gray-600'
              onClick={() => setshowCart(false)}
            />
          </header>
          {items.length>0?<>
         <div className='w-full mt-9 flex flex-col gap-8 '>
            {items.map((item) => (
              <Card2
                key={item.id}
                name={item.name}
                price={item.price}
                image={item.image}
                id={item.id}
                qty={item.qty}
              />
            ))}
          </div>
            <div className = 'w-full border-t-2 border-b-2 border-gray-400 mt-4 flex flex-col gap-1 p-8'>
 <div className='w-full flex justify-between items-center'>
  <span className='text-md text-gray-600 font-semibold'>subtotal</span>
  <span className ='text-green-400 font-semibold text-md'>Rs  {subtotal}</span>
 </div>
 

<div className='w-full flex justify-between items-center'>
  <span className='text-md text-gray-600 font-semibold'>Delivery Fee</span>
  <span className ='text-green-400 font-semibold text-md'>Rs  {deliveryFee}</span>
 </div>

    <div className='w-full flex justify-between items-center'>
  <span className='text-md text-gray-600 font-semibold'>Taxes</span>
  <span className ='text-green-400 font-semibold text-md'>Rs  {taxes}</span>
 </div>


             </div>
             <div className='w-full flex justify-between items-center p-9'>
  <span className='text-md text-gray-600 font-semibold'>Total</span>
  <span className ='text-green-400 font-semibold text-md'>Rs  {total}</span>
 </div>
 <button
  className='w-[80%] p-3 rounded-lg bg-green-500 hover:bg-green-400 transition-all'
  onClick={() => {
    toast.success("Order placed....!");
  }}
>
  Place Order
</button>
  </>:<div className='text-center text-4xl text-green-500 font-bold pt-15'>Empty Cart</div>
     }
             </div>
      )}
    </div>
  );
};

export default Home;