import { createSlice } from "@reduxjs/toolkit"

//state
    const initialState={
    count:0
    }
//logic
const counterSlice=createSlice({
    name:"counterSlice",
    initialState,
    reducers:{
        increment:(state)=>
        {
                state.count++
        },
        decrement:(state)=>
        {
            state.count--
        },
        reset:(state)=>{
            state.count=0
        }
    }

})
export const {increment,decrement,reset}=counterSlice.actions
const countReducer=counterSlice.reducer
export default countReducer