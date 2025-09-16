import {createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProductCategories = createAsyncThunk(
    "category/fetchProductCategories",
    async (_, {rejectWithValue}) => {
        try {
            const response = await axios.get("/category/GetListCategory", {
                params: {lang: "en"}
            })

            console.log("==> Response fetchProductCategories:", fetchProductCategories)

            return response.data;
        } catch (error) {
            return rejectWithValue(error || "An error occurred when fetching product categories.");
        }
    }
)