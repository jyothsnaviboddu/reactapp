import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./CounterSlice";
function Counterpath()
{
    var {count}=useSelector((state)=>state.cReducer)
    const r=useRef()
   useEffect(()=>
    {
        if(count==1)
        {
            r.current.disabled=true
        } 
        else
        {
                r.current.disabled=false
        }   

    },[count])
    var dispatch=useDispatch()
  //  console.log(count)
    return <div className="border border-3 border-success rounded-4 p-3 m-4">
            <h1>Count:{count}</h1>
            <button onClick={()=>{dispatch(increment())}} >Increment</button>
            <button
             onClick={()=>{dispatch(decrement())}}
              ref={r}
             >Decrement
             </button>
            <button onClick={()=>{dispatch(reset())}}>Reset</button>
    </div>
}
export default Counterpath