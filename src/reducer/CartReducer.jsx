/************update and access using state and action************************/

export const cartReducer = (state, action) => {
    // {method, access data}
    const {type, payload} = action;
    switch(type) {
        case "ADD_TO_CART" :
            return {...state, cartListItem: payload.cartListItem}
        case "REMOVE_FROM_CART" :
            return {...state, cartListItem: payload.cartListItem}
        case "UPDATE_TOTAL" :
            return {...state, total: payload.total}
        default:
            throw new Error("No case found in cartRender");
    }
}
