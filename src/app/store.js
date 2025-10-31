import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "../features/productApi";

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
  },
  middleware: (defaultMiddleWare) =>
    defaultMiddleWare().concat(productApi.middleware),
});
