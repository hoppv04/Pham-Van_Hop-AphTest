import {createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProductsByCategory = createAsyncThunk(
    "products/fetchProductByCategory",
    async ({page, ids}, {rejectWithValue}) => {
        try {
            const response = await axios.get("/product/GetProductByCategory", {
                params: {
                    lang: "en",
                    page,
                    ids
                }
            })

            console.log("==> Response fetchProductCategories:", response)

            return await response.data.items;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when fetching products by category.");
        }
    }
)

export const fetchProductByUrl = createAsyncThunk(
    "product/fetchProductByUrl",
    async (url, {rejectWithValue}) => {
        try {
            const response = await axios.get("product/GetProductByUrl", {
                params: {
                    lang: "en",
                    url
                }
            })

            console.log("==> Response fetchProductByUrl:", response)

            return response;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when fetching product by url.");
        }
    }
)

export const fetchRelatedProducts = createAsyncThunk(
    "products/fetchRelatedProducts",
    async (id, {rejectWithValue}) => {
        try {
            const response = await axios.get("product/GetRelatedProducts", {
                params: {
                    lang: "en",
                    id
                }
            })

            console.log("==> Response fetchRelatedProducts:", response)

            return response;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when fetching related products.");
        }
    }
)

export const fetchSearchProducts = createAsyncThunk(
    "products/fetchSearchProducts",
    async (query, {rejectWithValue}) => {
        try {
            const response = await axios.get("product/GetRelatedProducts", {
                params: {
                    lang: "en",
                    query
                }
            })

            console.log("==> Response fetchSearchProducts:", response)

            return response.data;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when fetching search products.");
        }
    }
)

export const filterSearchProduct = createAsyncThunk(
    "products/filterSearchProduct",
    async (searchBody, {rejectWithValue}) => {
        try {
            const response = await axios.post("/product/FilterSearchProduct", {
                lang: "en",
                ...searchBody
            })

            console.log("==> Response filterSearchProduct:", response)

            return response.data;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when filterSearchProduct.");
        }
    }
)