import { useFormik } from "formik";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add } from "./CommentSlice";
import CommentDisplay from "./CommentDisplay";
import CommentForm from "./CommentForm";
function Comment()
{
    var {comment}=useSelector(state=>state.commentR)
    return <div className="border border-5 border-info p-3 m-3">
                        <h1>Comments</h1>
                        <CommentForm/>
                        <ul>
                            {
                                comment.map((c,i)=>
                                {
                                      //  console.log(c)
                                        return <CommentDisplay comment={c} i={i}></CommentDisplay>
                                })
                            }
                        </ul>


    </div>
}
export default Comment