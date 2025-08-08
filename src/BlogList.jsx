import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { handleDeleteBlog, handleEditBlog, setBlogOnPageLoad } from "./slices/blog"

function BlogList() {
  const { blogs } = useSelector(state => state.blog)
  const dispatch = useDispatch()
  
  useEffect(() => {
    dispatch(setBlogOnPageLoad({
      blogs: JSON.parse(localStorage.getItem('myblog')) || []
    }))
  }, [dispatch])

  const handleEdit = (blogId) => {
    dispatch(handleEditBlog({
      currentId: blogId
    }))
  }

  const handleDelete = (blogId) => {
    dispatch(handleDeleteBlog({
      currentId: blogId
    }))
  }

  return (
    <div className="p-0 space-y-6 h-full">
      {blogs.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No blog posts yet. Please add one!</p>
      ) : (
        blogs.map(blog => (
          <div 
            key={blog.id}
            className="bg-gray-800 rounded-lg shadow-md p-8 hover:bg-gray-750 transition duration-200 mb-6"
          >
            <h3 className="text-xl font-bold text-white mb-2">{blog.title}</h3>
            <p className="text-gray-300 mb-4">{blog.description}</p>
            <div className="flex space-x-3">
              <button
                onClick={() => handleEdit(blog.id)}
                className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-medium rounded-md transition duration-200"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(blog.id)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}



export default BlogList