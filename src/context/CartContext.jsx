import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { getFoodDescription, getFoodImage, getFoodName } from "../data/foodItems.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage("food-order-cart", []);

  const addToCart = (food) => {
    const cartFood = {
      id: food.id,
      name: getFoodName(food),
      description: getFoodDescription(food),
      image: getFoodImage(food),
      price: Number(food.price) || 0,
    };

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === cartFood.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === cartFood.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentItems, { ...cartFood, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      totalAmount,
      addToCart,
      removeFromCart,
      clearCart,
    }),
    [cartItems, cartCount, totalAmount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
