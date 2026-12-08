import {useState} from 'react';
import './App.css';
import Register from './pages/Register';
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login';
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart';
function App() {
  const [cartItems,setCartItems]=useState([]);
  const[username,setUsername]=useState(localStorage.getItem('username')||"");
  const isLoggedIn=Boolean(localStorage.getItem('access'));
  function handleLogin(user){
    localStorage.setItem('username',user);
    setUsername(user);
  }
  function handleLogout(){
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('username');
    setUsername('');
    window.location.href='/';
  }
  function addToCart(product){
    setCartItems((currentItems)=>{
      const existingItem=currentItems.find(
        (item)=>item.id===product.id);
        if(existingItem){
          return currentItems.map((item)=>item.id===product.id
          ?{...item,quantity:item.quantity+1}:item);
        }
        return[
          ...currentItems,{...product,quantity:1}];
        
      
    });
  }
  function updateQuantity(id,change){
    setCartItems((currentItems)=>currentItems.map((item)=>item.id===id?{
      ...item,quantity:item.quantity+change}
      :item).filter((item)=>item.quantity>0)
    );
   
  }
  function removeFromCart(id){
    setCartItems((currentItems)=>currentItems.filter((item)=>item.id!==id));
  }
  const cartCount=cartItems.reduce(
    (total,item)=>total+item.quantity,0);
  
  return (
   <><Navbar cartCount={cartCount} username={username}
   isLoggedIn={isLoggedIn}
   OnLogout={handleLogout}/><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu addToCart={addToCart}/>} />
        <Route path="/cart"element={<Cart cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}/>}
        />
        <Route path='/login' element={<Login onLoginSuccess={handleLogin}/>}/>
        <Route path="/register" element={<Register />} />
      
      </Routes>
   </>
    
  );
}

export default App;