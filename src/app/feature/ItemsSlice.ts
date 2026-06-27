import {createSlice} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Item } from '../../types/Items'

// Define a type for the slice state
interface ItemsState {
    items: Item[]
}
// Define the initial state using that type
const initialState: ItemsState = {
    items: []
}

export const itemsSlice = createSlice({
    name: 'items',
    initialState,
    reducers: {

        // Use the PayloadAction type to declare the contents of `action.payload`
        //We will be destructuring the action payload
        addItem: (state, action: PayloadAction<Item>) => {
            state.items.push(action.payload)
        },
        //updateItem
    updateItem: (state, action: PayloadAction<Item>) => {
        const updatedItem = action.payload;
        //if item exist update it
        const itemsToUdate = state.items.find(item => item.id === updatedItem.id);

        if(itemsToUdate){
            state.items = state.items.map(item => item.id === updatedItem.id ? updatedItem : item);
        }

    },
        //deleteItem
        deleteItem: (state, action: PayloadAction<number>) => {
            const id = action.payload //destructure the action payload to get the id
            state.items = state.items.filter(item => item.id !== id);
        },







    }
})