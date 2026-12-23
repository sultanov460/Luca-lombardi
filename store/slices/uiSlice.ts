import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export const uiSlice = createSlice({
  name: "ui",
  initialState: { cartOpen: false },
  reducers: {
    setCartOpen: (state, action: PayloadAction<boolean>) => {
      state.cartOpen = action.payload;
    },
  },
});

export const { setCartOpen } = uiSlice.actions;
export default uiSlice.reducer;
