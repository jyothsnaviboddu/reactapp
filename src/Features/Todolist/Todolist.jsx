import React, {  useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add,del} from "./TodolistSlice";
function Todolist()
{
    function hello(e)
    {
           console.log(e)
            if(e.key=='Enter')
            {   e.target.value=""
                dispatch(add(todo))
            }   
    }
    useEffect(()=>{
            r.current.focus()
    },[])
    const r=useRef()
    const [todo,setTodo]=useState("")
    const {todos}=useSelector((state)=>state.todoR)
    var dispatch=useDispatch()
    //console.log(todos)
    return <div className="border border-3 border-info p-3 m-4 ">
                <h1>Todolist</h1>
                <input type="text" onChange={(e)=>{setTodo(e.target.value)}} onKeyUp={(e)=>{hello(e)}} ref={r}/>
                <button 
                onClick={()=>{dispatch(add(todo))}}  >
                    Add</button>            
              <ul>
                {

                    todos.map((t,i)=>{
                        return <li key={t}>{t}
                        <button
                        onClick={()=>{
                            dispatch(del(i))
                        }}
                        >
                        Delete</button>
                        </li>
                    })
                    
                }
                </ul>
           </div>
}
export default Todolist