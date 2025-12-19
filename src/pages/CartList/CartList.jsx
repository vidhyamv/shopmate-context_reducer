import { CartCard } from "../../components"
import { useCart } from "./../../context/CartContext";
import useTitle from '../../hooks/useTitle';
// import { useContext } from "react";
import './CartList.css'
// import { cartContext } from "../../context/cartContext";

function CartList({title}) {

  // if cartContext exports => 
  // if multi variable need to access then this is not possible to call mutliple times
  // const {total} = useContext(cartContext);

  const {cartListItem, total} = useCart();

  useTitle(title);

  return (
    <>
      <main>
        <section className='container'>
          <div className='carts'>
            <h1>Total: {total}</h1>
          {cartListItem.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            cartListItem.map(item => (
              <CartCard key={item.id} cart={item} />
            ))
          )}
          </div>
        </section>
      </main>
    </>
  )
}

export default CartList
