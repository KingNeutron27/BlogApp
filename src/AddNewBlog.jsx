import { useDispatch, useSelector } from "react-redux"
import { cancelEdit, handleFormSubmit, handleInputChange } from "./slices/blog"

function AddNewBlog() {
  const { formData, isEditing } = useSelector(state => state.blog)
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.description) {
      return alert('Please fill in all fields')
    }
    dispatch(handleFormSubmit())
  }

  const handleOnchange = (e) => {
    dispatch(handleInputChange({
      [e.target.name]: e.target.value
    }))
  }

  const handleCancel = () => {
    dispatch(cancelEdit())
  }

  return (
    <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Add New Blog</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
            Blog Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            id="title"
            onChange={handleOnchange}
            value={formData.title}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
            Blog Description
          </label>
          <textarea
            name="description"
            placeholder="Blog Description"
            id="description"
            onChange={handleOnchange}
            value={formData.description}
            rows="4"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex space-x-3">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition duration-200"
          >
            {isEditing ? 'Update Blog' : 'Add New Blog'}
          </button>
          {isEditing && (
            <button
              onClick={handleCancel}
              type="button"
              className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white font-medium rounded-md transition duration-200"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default AddNewBlog