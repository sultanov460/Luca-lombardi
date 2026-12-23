import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/product";

const initialState: { items: Product[] } = { items: [] };

export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const { id } = action.payload;
      const exists = state.items.some((item) => item.id === id);
      state.items = exists
        ? state.items.filter((item) => item.id !== id)
        : [action.payload, ...state.items];
    },
    setWishlist: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
  },
});

export const { toggleWishlist, setWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
