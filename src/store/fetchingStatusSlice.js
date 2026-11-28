import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_ITEMS } from "../data/items";

const fetchStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    fetchDone: false,
    currenlyFetching: false,
  },
  reducers: {
    markFetchinDone: (state) => {
      return state.fetchDone = true;
    },
    markFetchingStarted: (state) => {
      return state.currenlyFetching = true;
        },
    markFetchingFinished: (state) => {
    return state.currenlyFetching = false;
    },
  },
});

export const fetchingStatusActions = fetchStatusSlice.actions;
export default fetchStatusSlice;
