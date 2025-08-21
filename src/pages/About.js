import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Anchor, Forest, Shield, Star, } from '@mui/icons-material'


const About = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar/>
      <div class="bg-blue-500 ">
    
    {/* <!-- Hero Section --> */}
    <section class="flex items-center justify-center py-20 relative">
        <div class="max-w-4xl mx-auto text-center px-4">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading">About Voyage Vessels</h1>
            <p class="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Discover the story behind our passion for the water and commitment to exceptional boating experiences.</p>
            <a href="#our-story" class="bg-blue-400 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300">Explore Our Journey</a>
        </div>
    </section>

    {/* <!-- Our Story Section --> */}
    <section id="our-story" class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold mb-4 font-heading">Our Story</h2>
                <div class="w-20 h-1 bg-slate-600 mx-auto"></div>
            </div>
            <div class="flex flex-col md:flex-row items-center gap-12">
                <div class="w-full md:w-1/2 ">
                    <img src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" alt="Voyage Vessels founder" class="rounded-lg shadow-xl"/>
                </div>
                <div class="w-full md:w-1/2">
                    <h3 class="text-2xl  font-bold mb-6">From a Passion to a Mission</h3>
                    <p class="text-gray-700 mb-4">Founded in 2010, Voyage Vessels began as a small family operation with just two boats and a big dream. Our founder, Captain Michael Roberts, envisioned making premium boating experiences accessible to everyone.</p>
                    <p class="text-gray-700 mb-4">What started as a humble operation has now grown into the region's premier boat rental service, with a diverse fleet of over 50 vessels and a team of passionate maritime enthusiasts.</p>
                    <p class="text-gray-700 mb-6">Today, we continue to uphold our founding principles of safety, quality, and exceptional customer service, helping thousands of customers create unforgettable memories on the water each year.</p>
                    <div class="flex items-center space-x-4">
                        <div class="bg-blue-300 text-white rounded-full w-12 h-12 flex items-center justify-center">
                            <Anchor/>
                        </div>
                        <div>
                            <h4 class="font-semibold">Our Mission</h4>
                            <p class="text-gray-600">To provide exceptional boating experiences that create lifelong memories</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* <!-- Values Section --> */}
    <section class="py-16 bg-blue-400">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white font-heading">Our Values</h2>
                <div class="w-20 h-1 bg-white mx-auto"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                    <div class="bg-slate-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                        <Shield />
                    </div>
                    <h3 class="text-xl font-bold mb-4">Safety First</h3>
                    <p class="text-gray-700">We prioritize your safety with rigorously maintained vessels, comprehensive safety equipment, and thorough pre-departure briefings.</p>
                </div>
                <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                    <div class="bg-slate-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                        <Star />
                    </div>
                    <h3 class="text-xl font-bold mb-4">Quality Experience</h3>
                    <p class="text-gray-700">From our premium vessels to our attentive service, we're committed to delivering exceptional quality in every aspect of your journey.</p>
                </div>
                <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                    <div class="bg-slate-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                        <Forest/>
                    </div>
                    <h3 class="text-xl font-bold mb-4">Environmental Care</h3>
                    <p class="text-gray-700">We're dedicated to protecting our waterways through eco-friendly practices, clean-up initiatives, and educating our customers.</p>
                </div>
            </div>
        </div>
    </section>

    {/* <!-- Team Section --> */}
    <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold mb-4 font-heading">Meet Our Crew</h2>
                <div class="w-20 h-1 bg-slate-600 mx-auto"></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class=" bg-white rounded-lg shadow-md overflow-hidden transition duration-300">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Team member" class="w-full h-64 object-cover"/>
                    <div class="p-6">
                        <h3 class="text-xl  font-bold">Michael Roberts</h3>
                        <p class="text-gray-500 font-semibold mb-2">Founder & CEO</p>
                        <p class="text-gray-600">USCG Licensed Captain with 20+ years of experience</p>
                    </div>
                </div>
                <div class=" bg-white rounded-lg shadow-md overflow-hidden transition duration-300">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Team member" class="w-full h-64 object-cover"/>
                    <div class="p-6">
                        <h3 class="text-xl font-heading font-bold">Sarah Johnson</h3>
                        <p class="text-gray-500 font-semibold mb-2">Operations Manager</p>
                        <p class="text-gray-600">Ensuring smooth sailing for every customer experience</p>
                    </div>
                </div>
                <div class="team-member bg-white rounded-lg shadow-md overflow-hidden transition duration-300">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Team member" class="w-full h-64 object-cover"/>
                    <div class="p-6">
                        <h3 class="text-xl font-heading font-bold">David Chen</h3>
                        <p class="text-gray-500 font-semibold mb-2">Head of Maintenance</p>
                        <p class="text-gray-600">Keeping our fleet in pristine condition</p>
                    </div>
                </div>
                <div class="team-member bg-white rounded-lg shadow-md overflow-hidden transition duration-300">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80" alt="Team member" class="w-full h-64 object-cover"></img>
                    <div class="p-6">
                        <h3 class="text-xl font-heading font-bold">Emily Rodriguez</h3>
                        <p class="text-gray-500 font-semibold mb-2">Customer Experience</p>
                        <p class="text-gray-600">Dedicated to making your voyage unforgettable</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* <!-- Testimonials --> */}
    <section class="py-16 bg-blue-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-heading font-bold mb-4">What Our Customers Say</h2>
                <div class="w-20 h-1 bg-gray-200 mx-auto"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class=" bg-blue-700 p-8 rounded-lg">
                    <div class="flex items-center mb-4">
                        <div class="text-yellow-400">
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                        </div>
                    </div>
                    <p class="italic mb-6">"The team at Voyage Vessels made our anniversary special. The boat was impeccable and the service was exceptional. We'll definitely be back!"</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1509783236416-c9aff59dcf6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Customer" class="w-12 h-12 rounded-full mr-4"/>
                        <div>
                            <h4 class="font-semibold">Jennifer & Mark</h4>
                            <p class="text-blue-200">Anniversary Celebration</p>
                        </div>
                    </div>
                </div>
                <div class=" bg-blue-700 p-8 rounded-lg">
                    <div class="flex items-center mb-4">
                        <div class="text-yellow-400">
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                        </div>
                    </div>
                    <p class="italic mb-6">"As a fishing enthusiast, I've rented from many companies. Voyage Vessels stands out for their well-maintained boats and knowledgeable staff."</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Customer" class="w-12 h-12 rounded-full mr-4"/>
                        <div>
                            <h4 class="font-semibold">Robert Johnson</h4>
                            <p class="text-blue-200">Fishing Trip</p>
                        </div>
                    </div>
                </div>
                <div class=" bg-blue-700 p-8 rounded-lg">
                    <div class="flex items-center mb-4">
                        <div class="text-yellow-400">
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                            <Star/>
                        </div>
                    </div>
                    <p class="italic mb-6">"Our corporate event was a huge success thanks to Voyage Vessels. They handled everything professionally and made us look good!"</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=761&q=80" alt="Customer" class="w-12 h-12 rounded-full mr-4"/>
                        <div>
                            <h4 class="font-semibold">Amanda Peterson</h4>
                            <p class="text-blue-200">Corporate Event</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* <!-- Call to Action --> */}
    <section class="py-16 bg-blue-500 text-white">
        <div class="max-w-4xl mx-auto text-center px-4">
            <h2 class="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to Set Sail?</h2>
            <p class="text-xl mb-10 max-w-2xl mx-auto">Join the thousands of satisfied customers who've experienced the Voyage Vessels difference.</p>
            <div >
                <button class="border-2 border-white text-white font-semibold py-3 px-8 rounded-full transition duration-300 hover:bg-white hover:text-blue-600">Contact Us</button>
            </div>
        </div>
    </section>

    
</div>
      <Footer/>
    </div>
  )
}

export default About