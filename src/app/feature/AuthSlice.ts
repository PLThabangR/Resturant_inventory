import { createSlice,  } from "@reduxjs/toolkit";
import type { PayloadAction } from '@reduxjs/toolkit'
import type {User} from '../../types/User'


//Initial state
const user:User = {
        id: 0,
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        cellNumber: 0}

export const authSlice = createSlice({
    name: "auth",
    initialState: {user}, //initial state imagine as use state

    //Reducers are functions that modify the state
    //they take instructions of what to do with each slice of the cake
    reducers: {
        //Destructurefunction argument {payload:User}
        loginUser: (state, action:{payload:User}) => {
            //set the logged user to the local storage
            //extract email from action payload
            const email = action.payload.email
            localStorage.setItem('email', JSON.stringify(email))
            //update the state to the current user
            state.user = action.payload
        
        },//end login
        logoutUser: (state) => {
            //clear state with initial state
            state.user = user
            //clear local storage
            localStorage.clear();
        },//end logout

        //Undestructure function argument {payloadAction<User>}
        updateUser: (state, action:PayloadAction<User>) => {
        if(action.payload){
            //update the state with the updated user deatails
            state.user = action.payload
            console.log(state.user)
        }
        }//end updateUser

    }//end reducers
})//end authSlice


//We export the actions finctons
export const {loginUser, logoutUser, updateUser} = authSlice.actions
// we export the reducer from authSlice hence we use authSlice.reducer
export default authSlice.reducer