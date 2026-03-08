'use client'

import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { useState } from "react";
import type { CartItem, Pizza } from "./types";
import Cart from "./pages/Cart";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Delivered from "./pages/Delivered";
import MainLayout from "./Layout/MainLayout";
import DashboardLayout from "./Layout/DashboardLayout";
import EditPizza from "./pages/editPizza";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase/firebase.config";

function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [cart, setCart] = useState<CartItem[]>([]);

  async function fetchPizzas() {
    const newUsers: Pizza[] = []
    const querySnapshot = await getDocs(collection(db, 'pizzas'))
    querySnapshot.forEach(pizza => {
      newUsers.push({ id: pizza.id, ...pizza.data() } as unknown as Pizza)
    })

    setPizzas(newUsers)
  }

  function addToCart(pizza: CartItem) {
    const existItem = cart.find(
      item => item.id === pizza.id && item.types === pizza.types && item.sizes === pizza.sizes
    );

    if (existItem) {
      setCart(prev =>
        prev.map(item => item.id === pizza.id && item.types === pizza.types && item.sizes === pizza.sizes
            ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart(prev => [...prev, pizza]);
    }
  }

  const increment = (id: string, type: number, size: number) => {
    setCart(cart =>
      cart.map(item => item.id === id && item.types === type && item.sizes === size
        ? { ...item, quantity: item.quantity + 1 }
        : item
      )
    );
  };

  const decrement = (id: string, type: number, size: number) => {
    setCart(cart =>
      cart
        .map(item =>
          item.id === id && item.types === type && item.sizes === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: string, type: number, size: number) => {
    setCart(cart =>
      cart.filter(
        item => !(item.id === id && item.types === type && item.sizes === size)
      )
    );
  };

  function clearCart() {
    setCart([]);
  }
  
  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity, 0
  );

  return (
    <div className="w-full h-screen">
      <Routes>
        <Route element={<MainLayout totalPrice={totalPrice} totalItems={totalItems} />}>
          <Route path="/" element={<Home addToCart={addToCart} pizzas={pizzas} getPizzas={fetchPizzas}/>} />
          <Route path="/cart" element={<Cart cart={cart} increment={increment} decrement={decrement} removeItem={removeItem} clearCart={clearCart} totalItems={totalItems} totalPrice={totalPrice} />} />
        </Route>
        <Route path="/edit/:id" element={<EditPizza />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout getPizzas={fetchPizzas}/></ProtectedRoute>}>
          <Route path="products" element={<AdminRoute><Products /></AdminRoute>} />
          <Route path="orders" element={<AdminRoute><Orders /></AdminRoute>} />
          <Route path="delivered" element={<AdminRoute><Delivered /></AdminRoute>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
