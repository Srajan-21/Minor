/* eslint-disable react-refresh/only-export-components */
// src/Components/CartContext.jsx
import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  restaurantId: null // Track the restaurant ID for the cart
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Check for restaurant conflict
      if (state.restaurantId && state.restaurantId !== action.payload.restaurantId) {
        // This check should ideally be done before dispatch, but we can enforce it here too
        // For now, we'll assume the component handles the UI feedback for conflict
        return state; 
      }

      const existingItem = state.items.find(item => item.id === action.payload.id);
      let newItems;
      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return {
        ...state,
        items: newItems,
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + action.payload.price,
        restaurantId: action.payload.restaurantId // Set restaurant ID if it's the first item
      };
    }

    case 'REMOVE_ITEM': {
      const itemToRemove = state.items.find(item => item.id === action.payload.id);
      if (!itemToRemove) return state;

      let newItems;
      if (itemToRemove.quantity === 1) {
        newItems = state.items.filter(item => item.id !== action.payload.id);
      } else {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }

      const newState = {
        ...state,
        items: newItems,
        totalItems: state.totalItems - 1,
        totalPrice: state.totalPrice - action.payload.price
      };

      // If cart becomes empty, reset restaurantId
      if (newState.items.length === 0) {
        newState.restaurantId = null;
      }

      return newState;
    }

    case 'DELETE_ITEM': {
      const itemToDelete = state.items.find(item => item.id === action.payload.id);
      if (!itemToDelete) return state;

      const newItems = state.items.filter(item => item.id !== action.payload.id);

      const newState = {
        ...state,
        items: newItems,
        totalItems: state.totalItems - itemToDelete.quantity,
        totalPrice: state.totalPrice - (itemToDelete.price * itemToDelete.quantity)
      };

      // If cart becomes empty, reset restaurantId
      if (newState.items.length === 0) {
        newState.restaurantId = null;
      }

      return newState;
    }

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}