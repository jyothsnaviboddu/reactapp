import { createSlice } from "@reduxjs/toolkit"

//state
const initialState=
{
        comment:[]
}
//logic
const commentSlice=createSlice({
    name:"commentSlice",
    initialState,
    reducers:{
        add:(state,action)=>
        {
            //console.log(action.payload.values)

            if(action.payload.i>=0)
            {
                state.comment[action.payload.i].reply.push(action.payload.values.com)
            }  
            else
                {
                    state.comment.push(action.payload.values)
                } 
          //   state.comment.push(action.payload.values)  
               // console.log(reply)
           // state.comment.push(action.payload)
        } 
    }
})
export const {add} =commentSlice.actions
const commentReducer=commentSlice.reducer
export default commentReducer