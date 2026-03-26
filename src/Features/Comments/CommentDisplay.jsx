import React, { useState } from "react";
import CommentForm from "./CommentForm";
function CommentDisplay(props)
{
    var [s,setS]=useState(false)
    console.log(props.comment)
    return<div className="border border-3 border-success m-2 p-3">
              <li>{props.comment.com} </li>
        
                    {s && <CommentForm i={props.i}></CommentForm>}
            
              <button onClick={()=>{setS(!s)}}>Reply</button>
              <ul>
                {
                    props.comment.reply.map((s)=>{
                        return <li>{s}</li>
                    })
                }
              </ul>
              
              

    </div>

   
}
export default CommentDisplay