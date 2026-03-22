import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name: 'cart',
    initialState: { value: [] },
    reducers: {
        addToCart: (state, action) => { state.value.push(action.payload ) },
        increaseQuantity: (state, action) => {
            const id = action.payload;
            state.value.push(state.value.find(item => item.idDrink === id));
        },
        decreaseQuantity: (state, action) => {
            const id = action.payload;
            const index = state.value.findIndex(item => item.idDrink === id);
            if(index !== -1){
                state.value.splice(index, 1);
            }
        },
        clearCart: (state) => {
            state.value = [];
        }
    }
})

export const { addToCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default  cartSlice.reducer;