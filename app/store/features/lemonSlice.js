import { createSlice } from "@reduxjs/toolkit";

export const lemonSlice = createSlice({
    name: 'lemon',
    initialState: { value: 0 },
    reducers: {
        sellLemonade: (state) => {
            state.value += 5;
        }, buyLemon: (state) => {
            state.value -= 2;
        },
    },
});

export const { sellLemonade, buyLemon } = lemonSlice.actions;

export default lemonSlice.reducer;