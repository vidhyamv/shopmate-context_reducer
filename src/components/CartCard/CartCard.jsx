import { Link } from 'react-router-dom';
import './CartCard.css'
import { useCart } from './../../context/CartContext';

function CartCard({ cart }) {

  const { id, name, price, image } = cart;

  const {removeFromCart} = useCart();

  return (
    <>
      <div className="cartCard">
        <Link className="cart-image" to={`/product/${id}`}>
          <img className="cart-img" src={image} alt="" />
        </Link>
        <div className="productName">
          <Link to={`/product/${id}`}>
            <h5 className="cart-title">{name}</h5>
          </Link>
        </div>
        <div className="productPrice">
          <span className='add-quantity'>$ {price }</span>
        </div>
        <div className="cart-remove">
          <button onClick={() => removeFromCart(cart)} className='remove-cart'>Remove</button>
        </div>
      </div>
    </>
  )
}

export default CartCard
