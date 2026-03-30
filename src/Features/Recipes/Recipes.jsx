import React from "react";
import { useGetAllRecipesQuery } from "../../Services/Recipes";
function Recipes()
{
    const {isLoading,data}=useGetAllRecipesQuery()
    console.log(data)
    return <div>
                <h1>{isLoading&&"Loading......"}</h1>
                <h1>Recipes</h1>
                <ul>
                        {
                            data?.recipes?.map((p)=>
                            {
                                return <li>{p.name}</li>
                            })
                        }
                </ul>
    </div>

}
export default Recipes