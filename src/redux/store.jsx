import { configureStore } from "@reduxjs/toolkit";
import route from "./route";
import user from "./user";
import category from "./category";
import product from "./product.jsx"

export const store = configureStore({
  reducer: { route, user, category, product},
});
export const { dispatch } = store;
