import React, { useState } from "react";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { add } from "./CommentSlice";
function CommentForm(props)
{
    
   // var [t,setT]=useState("")
    var dispatch=useDispatch()
    var commentForm=useFormik(
    {
            initialValues:
            {
                com:"",
                reply:[]
            },
            onSubmit:(values)=>{
              //  console.log(values)
                dispatch(add({values,i:props.i}))
            },
            
    })
  
     return <div>
                  <form onSubmit={commentForm.handleSubmit}>
                            <textarea
                             {...commentForm.getFieldProps("com")}
                              onKeyUp={(e)=>{e.key==='Enter'?dispatch(add(commentForm.values.com)):""}}>
                              </textarea>
                            <button type="submit">Submit</button>
                        </form>
             </div>
                      
}
export default CommentForm