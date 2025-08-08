import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  formData : {
    title : '',
    description : ''
  },
  blogs : [],
  isEditing : false,
  currentBlogId : null
}

export const blogSlice = createSlice({
  name : 'blog',
  initialState,
  reducers : {
    handleInputChange : (state, action) => {
      state.formData = {
        ...state.formData,
        ...action.payload
      }
    },

    handleFormSubmit : (state, action) => {
      if (state.isEditing) {
        state.blogs = state.blogs.map(blog => blog.id === state.currentBlogId
          ? {...blog, ...state.formData}
          : blog
        )
        state.isEditing = false,
        state.currentBlogId = null
      } else {
        state.blogs.push({
          id: nanoid(),
          ...state.formData
        })
      }
      localStorage.setItem('myblog', JSON.stringify(state.blogs))
      state.formData = initialState.formData
    },

    setBlogOnPageLoad : (state, action) => {
      state.blogs = action.payload.blogs
    },

    handleDeleteBlog : (state, action) => { 
      const { currentId } = action.payload
      state.blogs = state.blogs.filter(blog => blog.id !== currentId)
    },

    handleEditBlog : (state, action) => {
      const { currentId } = action.payload
      const blogToEdit = state.blogs.find(blog => blog.id === currentId)
      if (blogToEdit) {
        state.formData = {
          title : blogToEdit.title,
          description : blogToEdit.description
        }

        state.isEditing = true,
        state.currentBlogId = currentId
      }
    },

    cancelEdit : (state) => {
      state.formData = initialState.formData,
      state.isEditing = false,
      state.currentBlogId = false
    }
  }
})

export const {
  handleInputChange, 
  handleFormSubmit,
  setBlogOnPageLoad,
  handleDeleteBlog,
  handleEditBlog,
  cancelEdit
} = blogSlice.actions

export default blogSlice.reducer