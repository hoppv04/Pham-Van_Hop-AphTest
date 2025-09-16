import {createSlice} from "@reduxjs/toolkit";
import {fetchProductCategories} from "./thunks/categoryThunks.js";

const initialState = {
    productCategory: [],
    loading: false,
    error: null
};



export const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {
        setProductCategory: (state, action) => {
            state.productCategory = action.payload;
        },
    },
    extraReducers: (builder) => {
        // fetchProductCategories
        builder
            .addCase(fetchProductCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.productCategory = action.payload;
            })
            .addCase(fetchProductCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
});

export const {setProductCategory} = categorySlice.actions;

export default categorySlice.reducer;
