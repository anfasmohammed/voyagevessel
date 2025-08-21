import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { data } from '../Data/data'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const BoatDetails = () => {
  const {id}=useParams()
  const boat=data.find((item)=>Number(item.id)===Number(id))
  
  return (
    <div>
		<Navbar/>
      <div className="p-5 mx-auto sm:p-10 md:p-16 ">
	<div className="flex flex-col max-w-3xl mx-auto overflow-hidden rounded">
		<img
		src={boat.image} 
		alt={`${boat.title}`} 
		className="w-full h-60 object-cover sm:h-96" />

		<div className="p-6 pb-12 m-4 mx-auto -mt-16 space-y-6 lg:max-w-2xl sm:px-10 sm:mx-12 rounded-md bg-gray-50">
			<div className="space-y-2">
				<p  className=" text-2xl font-semibold font-heading sm:text-3xl text-blue-500">{boat.title}</p>
				<p className="text-xs">Rent:{""}
					<span   className="text-xs hover:underline">{boat.price}</span>
				</p>
			</div>
			<div>
				<p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam nulla necessitatibus temporibus cumque consequatur vel suscipit officia, qui molestiae ut eius perferendis ex optio aperiam atque non inventore! Architecto, excepturi.</p>
			</div>
		</div>
    <div className='flex justify-between'><button className='rounded-xl bg-blue-200 hover:bg-blue-400 hover:text-white text-slate-600 px-5 lg:px-7 py-2 text-2xl transition duration-300'>Rent now </button>
	<button className='rounded-xl bg-blue-200 hover:bg-blue-400 hover:text-white text-slate-600 px-5 lg:px-7 py-2 text-2xl transition duration-300'><Link to=".." relative="path">Back to all</Link> </button>
	</div>
	</div>
</div>
	<Footer/>
    </div>
  )
}

export default BoatDetails