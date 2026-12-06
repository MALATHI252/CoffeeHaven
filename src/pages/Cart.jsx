
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({cartItems,updateQuantity,removeFromCart}){
    const navigate=useNavigate();
    const totalPrice=cartItems.reduce(
        (total,item)=>total+item.price*item.quantity,0
    );

    const totalItems=cartItems.reduce(
        (total,item)=>total+item.quantity,0
    );

    return(
        <div className="cart-page">
            <div className="container">
                <h1 className="cart-title text-center">Your Shopping Cart</h1>

                {cartItems.length===0?(
                    <div className="empty-cart">
                        <h4>Your cart is empty!</h4>
                        <p>Looks like you haven't added any coffee yet.</p>
                        <Link to="/menu" className="continue-btn">
                            Explore Our Menu
                        </Link>
                    </div>
                ):(
                    <div className="row">
                        <div className="col-lg-8">
                            {cartItems.map((item)=>(
                                <div className="cart-item" key={item.id}>
                                    <div className="row align-items-center">
                                        <div className="col-md-4">
                                            <img src={item.image} alt={item.name} className="cart-product-img"/>
                                            </div>
                                            <div className="col-md-3"><h5 className="cart-product-name">{item.name}</h5>
                                            <p className="cart-price">Price: ₹{item.price}</p>
                                        </div>

                                        <div className="col-md-3">
                                            <button className="quantity-btn" onClick={()=>updateQuantity(item.id,-1)}>-</button>
                                            <span className="quantity-number">{item.quantity}</span>
                                            <button className="quantity-btn" onClick={()=>updateQuantity(item.id,1)}>+</button>
                                        </div>

                                        <div className="col-md-3">
                                            <h6>Subtotal: ₹{item.price*item.quantity}</h6>
                                            <button className="remove-btn" onClick={()=>removeFromCart(item.id)}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="col-lg-4">
                            <div className="cart-summary">
                                <h4>Order Summary</h4>
                                <hr/>
                                <p>Total Items: {totalItems}</p>
                                <h5 className="cart-total">Total: ₹{totalPrice}</h5>
                                <Link to="/menu" className="continue-btn">
                                    Continue Shopping
                                </Link>
                                <button className="btn btn-warning w-100 mt-3"onClick={()=>navigate("/checkout")}>Proceed to Checkout</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
export default Cart;
