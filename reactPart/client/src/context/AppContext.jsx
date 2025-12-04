/* eslint-disable react-hooks/immutability */
import React, { createContext, useEffect, useState } from 'react'
import { fetchCategory } from '../service/CategoryService';
import {fetchItems} from '../service/ItemService'


// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext(null);

export const AppContextProvider = (props) => {

    const [Categories,setCategories] = useState([]);
    const [itemsData, setItemsData] = useState([]);
    const [auth, setauth] = useState({
        token: null,
        role: null
    });
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
      const existingItem = cartItems.find(cartItem => cartItem.name === item.name);
      if(existingItem){
        setCartItems(cartItems.map(cartItems=>cartItems.name ===item.name ? {...cartItems,quantity: cartItems.quantity +1 } : cartItems));
      } else {
        setCartItems([...cartItems, {...item, quantity:1}]);
      }
    }

    const removeFromCart = (itemId) =>{
      setCartItems(cartItems.filter(item => item.itemId !== itemId));
    }

    const updateQuantity = (itemId, newQuantity) =>{
      setCartItems(cartItems.map(item => item.itemId === itemId ? {...item, quantity: newQuantity}: item));
    }


    useEffect(() => {

        async function loadData() {

            if(localStorage.getItem("token") && localStorage.getItem("role")){
              setAuthData(
                localStorage.getItem("token"),
                localStorage.getItem("role")
              )
            }

            const response = await fetchCategory();
            const itemResponse = await fetchItems();
            setCategories(response.data);
            setItemsData(itemResponse.data);

        }

        loadData();
    },[])

    const setAuthData = (token,role) =>{
      setauth({token,role});
    }

    const clearCart = () => {
      setCartItems([]);
    }


  const contextValue ={
    Categories,
    setCategories,
    auth,
    setAuthData,
    itemsData,
    setItemsData,
    addToCart,
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart
  }

  return <AppContext.Provider value={contextValue}>
    {props.children}
  </AppContext.Provider>
}
