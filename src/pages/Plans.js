import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CheckCircle } from '@mui/icons-material'

const Plans = () => {
  return (
    <div className='flex flex-col min-h-screen bg-gradient-to-b from-blue-900 to-blue-700'> 
      <Navbar/>
      <main className='flex-1 container mx-auto  px-4 py-8'>
        
        <h1 className='text-4xl md:text-5xl font-bold text-white text-center mb-12' >Our Rental Plans</h1>

        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          {/* monthly plan */}
          <div className='bg-white  rounded-xl shadow-2xl overflow-hidden transition-transform duration-300 hover:scale-105'>
           <div className='bg-blue-600 py-3 px-6'>
            <h2 className='text-2xl font-bold text-white text-center'>Monthly Membership</h2>
           </div>
            <div className='p-6'>
              <div className='text-center mb-6'>
              <span className='text-4xl font-bold text-gray-800'>₹113,437</span>
              <span className='text-gray-600'>/ month</span>
            </div>

            <h3 className=' font-semibold text-lg mb-3 text-blue-600'>Avilable Boats:</h3>
            <ul className='space-y-2 mb-6 '>
              <li className='flex items-center'>
                <CheckCircle  className='h-5 w-5 text-green-500 mr-2'/>
                Boeriders (22-24 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Houseboats (30-35 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Tug boats (26-28 ft)
              </li>
            </ul>

            <div className='bg-blue-50 p-4 rounded-lg mb-6'>
              <h4 className='font-semibold mb-2 '>Benefits:</h4>
              <ul className='text-sm space-y-1'>
                <li>• Unlimited monthly rentals</li>
                <li>• Priority booking</li>
                <li>• Free safety training</li>
                <li>• 10% discount on fuel</li>
              </ul>
            </div>

            <button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300'>
              Choose Monthly Plan
              </button>
          </div>
          </div>

          {/* Daily plan */}
          <div className='bg-white  rounded-xl shadow-2xl overflow-hidden transition-transform duration-300 hover:scale-105'>
           <div className='bg-blue-800 py-3 px-6'>
            <h2 className='text-2xl font-bold text-white text-center'>Daily Rental</h2>
           </div>
            <div className='p-6'>
              <div className='text-center mb-6'>
              <span className='text-4xl font-bold text-gray-800'>₹26,103</span>
              <span className='text-gray-600'>/ day</span>
            </div>

            <h3 className=' font-semibold text-lg mb-3 text-blue-600'>Avilable Boats:</h3>
            <ul className='space-y-2 mb-6 '>
              <li className='flex items-center'>
                <CheckCircle  className='h-5 w-5 text-green-500 mr-2'/>
                Hunting boats (18-20 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Center consoles (21-23 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Dinghies (14-16 ft)
              </li>
            </ul>

            <div className='bg-blue-50 p-4 rounded-lg mb-6'>
              <h4 className='font-semibold mb-2 '>Benefits:</h4>
              <ul className='text-sm space-y-1'>
                <li>• Flexible daily booking</li>
                <li>• No long-term commitment</li>
                <li>• Free life jackets</li>
                <li>• 24/7 support</li>
              </ul>
            </div>

            <button className='w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300'>
              Book Daily Rental
              </button>
          </div>
          </div>
          {/* hourly plans */}
        <div className='bg-white  rounded-xl shadow-2xl overflow-hidden transition-transform duration-300 hover:scale-105'>
           <div className='bg-blue-500 py-3 px-6'>
            <h2 className='text-2xl font-bold text-white text-center'>Hourly Rental</h2>
           </div>
            <div className='p-6'>
              <div className='text-center mb-6'>
              <span className='text-4xl font-bold text-gray-800'>₹8,643</span>
              <span className='text-gray-600'>/ first hour</span>
              <p className='text-sm text-gray-500'>₹6,551 each additional hour</p>
            </div>

            <h3 className=' font-semibold text-lg mb-3 text-blue-600'>Avilable Boats:</h3>
            <ul className='space-y-2 mb-6 '>
              <li className='flex items-center'>
                <CheckCircle  className='h-5 w-5 text-green-500 mr-2'/>
                Runabouts (16-18 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Pontoon boats (20-22 ft)
              </li>
              <li className='flex items-center'>
                <CheckCircle className='h-5 w-5 text-green-500 mr-2'/>
                Fishing boats (18-20 ft)
              </li>
            </ul>

            <div className='bg-blue-50 p-4 rounded-lg mb-6'>
              <h4 className='font-semibold mb-2 '>Benefits:</h4>
              <ul className='text-sm space-y-1'>
                <li>• Pay only for time used</li>
                <li>• Perfect for quick outing</li>
                <li>• Easy in-and-out</li>
                <li>• No hidden fees</li>
              </ul>
            </div>

            <button className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300'>
              Choose Monthly Plan
              </button>
          </div>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}

export default Plans