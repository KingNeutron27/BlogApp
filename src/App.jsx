import AddNewBlog from './AddNewBlog'
import BlogList from './BlogList'

function App() {
  return (
    <>
       <h1 className='sm:text-4xl font-bold text-center sm:my-5 my-2 text-2xl'>Blog App</h1>
      <div className='flex flex-col md:flex-row gap-6 sm:p-6 p-4 min-h-screen bg-gray-90'>
        <div className="md:w-1/3 lg:w-2/4">
          <AddNewBlog />
        </div>
        
        <div className="md:w-2/3 lg:w-3/4">
          <BlogList />
        </div>
      </div>
    </>
  )
}

export default App
