import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_ITEMS } from "../data/items";

const itemSlice = createSlice({
  name: "item",
  initialState: DEFAULT_ITEMS,
  reducers: {
    addInitialItems: (store, action) => {
      console.log("reducer", store, action)
      return action.payload;
    },
  },
});

export const itemsActions = itemSlice.actions;
export default itemSlice.reducer;