import { useState } from "react"
import { Close, Menu, Sailing } from "@mui/icons-material"
import { NavLink } from "react-router-dom"



const Navbar = () => {
  const[extendNavbar,setExtentNavbar]=useState(false)

  const handleToggle =()=>setExtentNavbar(prev => !prev);
  const handleClose =()=>setExtentNavbar(false)

  return (
       <>
       {/* Desktop Navbar */}
       <nav className="hidden md:flex">
                <div className=" flex w-full  justify-between items-center mx-auto z-50 py-3 bg-blue-700 px-2">
               <div className='flex text-xl gap-1 items-center md:text-2xl font-mono ml-3 font-bold text-white '>
                  <Sailing />
                <NavLink className={"hover:scale-110 translate-x-1 transform transition duration-300"} to={"/"}>Voyage Vessels</NavLink>
                </div>
                <ul className='hidden md:flex font-semibold text-white '>
                  <li className='px-2'><NavLink to={"/plans"} className={({isActive})=>isActive?'underline':""} >Plans</NavLink> </li>
                  <li className='px-2'><NavLink to={"/about"} className={({isActive})=>isActive?'underline':""}>About us</NavLink></li>
                  <li className='px-2'><NavLink to={"/Boats"} className={({isActive})=>isActive?'underline':""}>Boats</NavLink></li>
                </ul>
               </div>    
              
       </nav>

       {/* Mobile Navbar */}
       <div className="md:hidden bg-blue-700 ">
        <div className="text-white flex px-2 py-2 justify-between">
          <div className="flex gap-1"><Sailing />
          <NavLink className={"font-bold text-xl font-mono hover:scale-110 translate-x-1 transform transition duration-300"} to={"/"}>Voyage Vessels</NavLink>
          </div>
        <button onClick={handleToggle}>
          {extendNavbar?<Close/>:<Menu/>}
        </button>
        </div>
        {extendNavbar && (
          <div className="mobile-menu bg-blue-700 px-3 py-5">
            <ul className="flex flex-wrap gap-2 mt-2 ">
              {['About','Plans','Boats'].map(label=>(
                <li kay={label}
                    className="btn btn-circle text-white btn-outline px-9"
                    onClick={handleClose}>
                      <NavLink to={`/${label.toLowerCase()}`}>{label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
       </div>
      </>
  )
}

export default Navbar


 
             