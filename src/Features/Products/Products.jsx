import React from "react";
import { useGetAllProductsQuery } from "../../Services/Products";
function Products()
{
    const {isLoading,data}=useGetAllProductsQuery()
    console.log(data)
    return <div>
                <h1>{isLoading&&"Loading......"}</h1>
                <h2>Products</h2>
                <ul>
                        {
                            data?.products?.map((p)=>
                            {
                                return <li>{p.title}</li>
                            })
                        }
                </ul>
    </div>

}
export default Products