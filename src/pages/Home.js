import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar/>
      
      
    <main className=' flex flex-col md:flex-row flex-1 justify-between items-center w-full px-4 py-8 gap-8'> 
    <div className=' flex flex-col bg-gradient-to-r from-blue-400/80 to-transparent h-full w-full md:w-[50%] p-6 gap-4 justify-center '>
    <h1 className=' text-4xl md:text-5xl lg:text-6xl font-bold text-white'>Your Journey Awaits on the Water!</h1>
    <h2 className=' text-2xl md:text-3xl lg:text-4xl font-semibold text-white/90'>Explore the water like never before, rent a boat and make waves.</h2>
    <Link to={"/plans"}>
    <button className='btn bg-white text-blue-600 hover:bg-blue-100 rounded-full px-6 py-3 text-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl'>
      Find your plan...
      </button>
      </Link>
    </div>
    {/*Image Container */}
    <div className='w-full md:w-[50%] h-[400px] md:h-[500px] relative'>
      <div className='absolute inset-0 bg-white p-2 rounded-2xl border-4 border-blue-200 shadow-xl'>
        <img 
        src="https://images.unsplash.com/photo-1501771924607-209f42a6e7e4?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Boat on water"
        className='object-cover w-full h-full rounded-xl' />
      </div>
    </div>
    

    </main>
      
    <Footer className='mt-auto py-4'/>
    </div>
  )
}

export default Home