import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./feature/AuthSlice";

// Configure the store object
export const store = configureStore({
    //we passing slice and reducers
    reducer: {
        auth: authReducer,
    },
});

// `RootState` and `AppDispatch` types from the store itself
//Add type to store for typescript to understand
export type RootState = ReturnType<typeof store.getState>; //this give us access to the state
export type AppDispatch = typeof store.dispatch; //this give us access to the dispatch functions

