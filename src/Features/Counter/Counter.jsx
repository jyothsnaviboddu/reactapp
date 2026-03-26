import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { inc ,dec,reset} from "./counterSlice";

function Counter()
{
    var {count}=useSelector(state=>state.countR)
    var dispatch=useDispatch()

    return <div className="border border-2 border-info p-3 m-4">
                    <h1>Count:{count}</h1>
                    <button onClick={()=>
                    {
                            dispatch(inc())

                    }}>Increment</button>
                    <button onClick={()=>
                    {
                        dispatch(dec())
                    }}  
                    >Decrement</button>
                    <button onClick={()=>{
                        dispatch(reset())
                    }}
                    >Reset</button>
         </div>

}
export default Counter