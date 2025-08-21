import { useState } from 'react'
import { data } from '../Data/data'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


const Boats = () => {
    const [searchTerm,setSearchTerm]=useState("")
  return (
    <div className='flex flex-col min-h-screen bg-gray-50' >
        <Navbar/>
        <main className='flex-1 container mx-auto px-4 py-8'>
        <div className='flex flex-col items-center gap-8'>
            {/* Search Bar */}
            <div className='w-full max-w-2xl mt-4'>
                <SearchBar setSearchTerm={setSearchTerm} searchTerm={searchTerm} /></div>
            {/* Title */}
            <h1 className='text-gray-700 text-3xl md:text-5xl font-bold py-4 text-center'>EXPLORE OUR BOATS</h1>
            {/* Boat Cards Grid */}
            <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 '>
                {
                    data && data.filter((item)=>{
                        return searchTerm.toLowerCase()===""?item:item.title.toLowerCase().includes(searchTerm)
                    })
                    .map((item)=>{
                        return(
                            <div key={item.id} 
                                 className="max-w-xs w-full h-full rounded-lg overflow-hidden  shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
                                <Link to={`/boats/${item.id}`} className='group block h-full'>
                                {/* image */}
                                <div className='relative h-72 w-full overflow-hidden'>
                                    <img src={item.image} 
                                        alt={`${item.title} boat`}
                                        className='object-cover w-full h-full group-hover:scale-105 transition-transform duration-300' />
                                </div>
                                {/* Content */}
	<div className=" flex flex-col justify-between p-6 h-[calc(500px-18rem)] ">
		<div className="space-y-3">
			<h2 className="text-2xl font-semibold text-gray-800">{item.title}</h2>
			<p className="text-gray-600 line-clamp-3">{item.discription}</p>
            <p className='text-lg font-medium text-blue-600'>${item.price}/day</p>
		</div>
		<button type="button" className="mt-4 w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors duration-300">View Details</button>
	</div>
    </Link>
	
</div>
                        )
                    })
                }
            </div>
        </div>
        </main>
        <Footer/>
    </div>
  )
}

export default Boats