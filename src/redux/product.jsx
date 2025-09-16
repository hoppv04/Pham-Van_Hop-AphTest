import {createSlice} from "@reduxjs/toolkit";
import {
    fetchProductByUrl,
    fetchProductsByCategory,
    fetchRelatedProducts,
    fetchSearchProducts, filterSearchProduct
} from "./thunks/productThunks.js";

const initialState = {
    product: undefined,
    allProducts: [],
    relatedProducts: [],
    productCategories: [],
    productFilters: [],
    loading: false,
    error: null,
}

export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        setCurrentProduct: (state, action) => {
            state.product = action.payload;
        }
    },
    extraReducers: (builder) => {
        // fetchProductsByCategory
        builder.addCase(fetchProductsByCategory.pending, (state => {
            state.loading = true;
            state.error = null;
        }))
        builder.addCase(fetchProductsByCategory.fulfilled, (state, action) => {
            state.allProducts = action.payload;
            state.loading = false;
        })
        builder.addCase(fetchProductsByCategory.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // fetchProductByUrl
        builder.addCase(fetchProductByUrl.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchProductByUrl.fulfilled, (state, action) => {
            state.product = action.payload;
            state.loading = false;
        });
        builder.addCase(fetchProductByUrl.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // fetchRelatedProducts
        builder.addCase(fetchRelatedProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(fetchRelatedProducts.fulfilled, (state, action) => {
            state.relatedProducts = action.payload;
            state.loading = false;
        })
        builder.addCase(fetchRelatedProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // fetchSearchProducts
        builder.addCase(fetchSearchProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(fetchSearchProducts.fulfilled, (state, action) => {
            state.allProducts = action.payload.products;
            state.productCategories = action.payload.categories;
            state.productFilters = action.payload.filters;
            state.loading = false;
        })
        builder.addCase(fetchSearchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // filterSearchProduct
        builder.addCase(filterSearchProduct.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(filterSearchProduct.fulfilled, (state, action) => {
            state.allProducts = action.payload;
            state.loading = false;
        })
        builder.addCase(filterSearchProduct.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export const {setCurrentProduct} = productSlice.actions;
export default productSlice.reducer;