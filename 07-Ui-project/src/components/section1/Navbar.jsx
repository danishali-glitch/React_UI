import React from 'react'
import { Headset } from 'lucide-react'
const Navbar = () => {
    return (
        <div className='flex items-center justify-between py-6 px-16'>
            <h3 className='bg-black text-white rounded-full py-2 uppercase px-4 text-xs'>
                Albariq Alsahir Techincal Services
            </h3>
            <div className=' auto-rows-auto grid  lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 xs:grid-col-2  items-center justify-evenly '>
                <button className='bg-gray-200 py-2 px-5 m-1 uppercase tracking-widest text-xs rounded-full'>
                    Home
                </button>
                <button className='bg-gray-200 py-2 px-5 m-1 uppercase tracking-widest text-xs rounded-full'>
                    Services
                </button>
                <button className='bg-gray-200 py-2 px-5 m-1 uppercase tracking-widest text-xs rounded-full'>
                    About
                </button>
                <button className='bg-gray-200 py-2 px-5 m-1 uppercase tracking-widest text-xs rounded-full'>
                    Contact
                </button>
                <button className='bg-cyan-800 text-white hover:text-cyan-800 hover:bg-white hover:shadow-xl flex py-3 px-7 m-1 uppercase tracking-widest text-xs rounded-full'>
                    <Headset size={16} />  Call
                </button>
            </div>

        </div>
    )
}

export default Navbar