import logo from './logo.svg';
import './App.css';
import ProductList from "./components/product-list/ProductList"
import { useState, createContext } from 'react';
import Footer from './components/footer/Footer';

import Header from "./components/header/Header";
import { Routes ,Route } from 'react-router-dom';
import ContactUs from './components/screens/Contact';
import Home from './components/screens/Home';
import AboutUs from './components/screens/About';
import NotFound from './components/screens/NotFound';
import ProductDetail from './components/screens/ProductDetail';
import CartView from './components/product-list/CartView';
import CartContext from './contexts/CartContext';

  function App() {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    const updatedCart = cartItems.concat(product); 
    setCartItems(updatedCart);
  }

   
return(
  <CartContext.Provider value={{ cartItems, addToCart }}>
  <>
 <Header/>
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/Contact" element={<ContactUs/>} />
  <Route path="/About" element={<AboutUs/>}/>
 
  <Route path="/Products" element={<ProductList />}/>
  <Route path="/Products/:ProductId" element={<ProductDetail/>}/>
   <Route path="/Cart" element={<CartView />} />
  <Route path="*" element={<NotFound />}/>
 </Routes>

<Footer/>
  
  </>
  </CartContext.Provider>
  );}
   
export default App;
