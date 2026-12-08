import { Link } from 'react-router-dom'
import "./Navbar.css"
function Navbar({cartCount,username,isLoggedIn,onLogout}) {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
        <div className="container">
      <Link className="navbar-brand" to="/">Coffee Haven</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
      data-bs-target="#navbarMenu" aria-controls="navbarMenu" aria-expanded="false"
      aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
<div className="collapse navbar-collapse"id="navbarMenu">
  <ul className="navbar-nav ms-auto">
    <li className="nav-item">
      <Link className="nav-link"to="/">Home</Link>
    </li>
    <li className="nav-item">
      <Link className="nav-link"to="/menu">Menu</Link>
    </li>
    <li className="nav-item">
      <Link className="nav-link"to="/cart"> 🛒 Cart ({cartCount})</Link>
    </li>
    {isLoggedIn?(<><li className='nav-item'>
      <span className='nav-link'>Welcome,{username}</span></li>
      <li className='nav-item' ><button className='nav-link btn btn-link'onClick={onLogout}>Logout</button></li></>):(
    <li className='nav-item'>
      <Link className='nav-link'to='/login'>Login</Link>
    </li>
      )}
      </ul>
      

    </div>
    </div>
        </nav>
  );
}

export default Navbar;
