import { configureStore } from "@reduxjs/toolkit";
import itemSlice from "./itemSlice";
import fetchStatusSlice from "./fetchingStatusSlice";
const myntraStore = configureStore({
  reducer: {
    item: itemSlice,
    fetchStatus: fetchStatusSlice.reducer,
  },
});

export default myntraStore;