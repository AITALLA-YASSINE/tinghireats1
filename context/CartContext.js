import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [currentRestaurant, setCurrentRestaurant] = useState(null);

  const addToCart = (item, restaurant) => {
    if (currentRestaurant && currentRestaurant.id !== restaurant.id) {
      // Different restaurant — reset cart
      setCartItems([{ ...item, quantity: 1 }]);
      setCurrentRestaurant(restaurant);
      return;
    }
    setCurrentRestaurant(restaurant);
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      const newCart = prev.filter(i => i.id !== itemId);
      if (newCart.length === 0) setCurrentRestaurant(null);
      return newCart;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setCurrentRestaurant(null);
  };

  const getItemQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = currentRestaurant ? parseInt(currentRestaurant.deliveryFee) : 0;
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider value={{
      cartItems,
      currentRestaurant,
      addToCart,
      removeFromCart,
      clearCart,
      getItemQuantity,
      totalItems,
      subtotal,
      deliveryFee,
      total,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
