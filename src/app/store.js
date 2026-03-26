import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../Features/Counter/counterSlice'
import todolistReducer from '../Features/Todolist/TodolistSlice'
import commentReducer from '../Features/Comments/CommentSlice'
import countReducer from '../Features/Counterpath/CounterSlice'

export default configureStore({
  reducer: {
        countR:counterReducer,
        todoR:todolistReducer,
        commentR:commentReducer,
        cReducer:countReducer
  }
})