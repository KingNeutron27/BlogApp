import { configureStore } from "@reduxjs/toolkit";
import  blogReducer from './slices/blog'

const store = configureStore({
  reducer : {
    blog : blogReducer
  }
})

export default store