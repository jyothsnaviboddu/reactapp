import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Counter from './Features/Counter/Counter.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Todolist from './Features/Todolist/Todolist.jsx'
import Comment from './Features/Comments/Comments.jsx'
import './App.css'
import Counterpath from './Features/Counterpath/Counterpath.jsx'
import Products from './Features/Products/Products.jsx'
import Recipes from './Features/Recipes/Recipes.jsx'

function App()
 {
    return <div className='border border-4 border-success rounded p-2 m-4'>
                <h1>Hello Jyothsnavi</h1>
              <Products/> 
              <Recipes/>
               
               
    </div>
 }

export default App
