/********global state can access every page***************/

import { createContext, useContext, useReducer } from "react";
import { cartReducer } from "../reducer/CartReducer";

    const intitialState = {
        cartListItem : [],
        total : 0
    }

    const CartContext = createContext(intitialState);

export const CartProvider = ({children}) => {

    // [current data stored, set of state to pass value means action]
    const [state, dispatch] = useReducer(cartReducer, intitialState);

    const addToCart = (product) => {
        const updatedList = state.cartListItem.concat(product);
        updateTotal(updatedList);
        dispatch({
            type: "ADD_TO_CART",
            payload: {cartListItem: updatedList}
        });
    }

    const removeFromCart = (product) => {
        const updatedList = state.cartListItem.filter((item) => item.id !== product.id);
        updateTotal(updatedList);
        dispatch({
            type: "REMOVE_FROM_CART",
            payload: {cartListItem: updatedList}
        });
    }

    const updateTotal = (list) => {
        let total = 0;
        list.forEach((item) => total = total + item.price);
        dispatch({
            type: "UPDATE_TOTAL",
            payload: {total}
        });
    }

    let value = {
        total: state.total,
        cartListItem: state.cartListItem,
        addToCart,
        removeFromCart,
        updateTotal
    }

    return(
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext);
    return context;
}
