

const SearchBar = ({setSearchTerm,SearchTerm}) => {
    
  return (
    <div className='w-full max-w-md mx-auto'>
        <form onSubmit={(e)=>e.preventDefault()}>
          <input 
              type="text"
              placeholder='Search boats...'
              value={SearchTerm} 
              className='w-full bg-blue-50 border border-blue-100 focus:border-blue-300 outline-none  rounded-lg px-4 py-3 pr-10 text-gray-700 transition-all duration-200 focus:ring-2 focus:ring-blue-200 focus:bg-white' 
            onChange={(e)=>{setSearchTerm(e.target.value)}}
            aria-label='Search boats...' />
            
        </form>
    </div>
  )
}

export default SearchBar