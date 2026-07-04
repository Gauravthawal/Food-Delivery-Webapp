//  import React, { createContext, useState } from 'react';

// // Create the context
// export const dataContext = createContext();

// // Context Provider Component
// function UserContext({ children }) {
//     const [showCart,  setshowCart] = useState(false);
//   const [input, setInput] = useState("");

//   const data = {
//     input,
//     setInput,
//     showCart,
//     setshowCart
//   };

//   return (
//     <dataContext.Provider value={data}>
//       {children}
//     </dataContext.Provider>
//   );
// }

// export default UserContext;


import React, { createContext, useState } from 'react';

// Create the context
export const dataContext = createContext();

// Context Provider Component
function UserContext({ children }) {
  const [showCart, setshowCart] = useState(false);
  const [input, setInput] = useState("");
  const [cartItems, setCartItems] = useState([]); // ✅ Add this!

  const data = {
    input,
    setInput,
    showCart,
    setshowCart,
    cartItems,
    setCartItems, // ✅ Add this!
  };

  return (
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
  );
}

export default UserContext;
