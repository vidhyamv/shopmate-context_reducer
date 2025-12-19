import { Link } from 'react-router-dom';
import { useCart } from './../../context/CartContext';
import { useEffect, useState } from 'react';
import './Card.css'

function Card({ product }) {

  const { id, name, price, image} = product;

  const [isInCart, setIsInCart] = useState(false);

  const {addToCart, removeFromCart, cartListItem } = useCart();

  useEffect(() => {
    const exists = cartListItem.find(item => item.id === id);
    setIsInCart(exists);
  },[cartListItem , id]);

  function handleCart() {
    console.log(product);
    if (isInCart) {
      removeFromCart(product);
    } else {
      addToCart(product);
    }
    // const updatedList = state.cartListItem.concat(product);
    // dispatchEvent({
    //   type: "ADD_TO_CART",
    //   payload: {cartListItem: updatedList}
    // })
    // setCartProducts([...cartproduct, product]); 
    // setCartProducts(prev => {
    //   const existing = prev.find(item => item.id === product.id);

    //   if (existing) {
    //     return prev.map(item =>
    //       item.id === product.id
    //         ? { ...item, quantity: item.quantity + 1 }
    //         : item
    //     );
    //   }
      
    //   return [...prev, { ...product, quantity: 1 }];
    // });
  }

  // useEffect(() => {
  //   console.log(cartproduct);
  // }, [cartproduct]);

  return (
    <>
      <div className="productCard">
        <Link className="product-image" to={`/product/${id}`}>
          <img className="product-img" src={image} alt="" />
        </Link>
        <div className="product-details">
          <Link to={`/product/${id}`}>
            <h5 className="name">{name}</h5>
          </Link>
          <p className="action">
            <span className='product-price'>$ {price}</span>
            <button onClick={handleCart} className={`add-cart ${isInCart ? 'remove' : ''}`}>
              {isInCart ? 'Remove' : 'Add To Cart'}
            </button>
          </p>
        </div>
      </div>
    </>
  )
}

export default Card
