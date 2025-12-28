import { createSlice } from "@reduxjs/toolkit";
import {
  loadCartFromStorage,
  saveCartToStorage,
} from "../../utils/cartStorage";

const initialState = {
  items: loadCartFromStorage(), // ✅ LOAD SAAT AWAL
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find(
        (i) => i.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      saveCartToStorage(state.items); // ✅ SIMPAN
    },

    decreaseQty: (state, action) => {
      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter(
            (i) => i.id !== action.payload
          );
        }
      }

      saveCartToStorage(state.items); // ✅ SIMPAN
    },

    clearCart: (state) => {
      state.items = [];
      saveCartToStorage([]);
    },
  },
});

export const { addToCart, decreaseQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
