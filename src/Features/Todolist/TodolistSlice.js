import { createSlice } from "@reduxjs/toolkit"


//state
    const initialState=
    {
        todos:["goto arunachalam","go to penchalakona"]
    }
//logic
export const todolistSlice=createSlice({
    name:"todolistSlice",
    initialState,
    reducers:{
                add:(state,action)=>
                {
                   
                   // console.log(state)
                   // console.log(action.payload)
                    state.todos.push(action.payload)
                       // console.log("hello nenu add ni")
                },
                del:(state,action)=>
                {
                    state.todos.splice(action.payload,1)

                }
                
           }
})
export  const {add,del}=todolistSlice.actions
const todolistReducer=todolistSlice.reducer
export default todolistReducer