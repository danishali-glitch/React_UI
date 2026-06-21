import React from 'react'
import Navbar from './navbar'
import Lefttext from './lefttext'
import Imagecontainer from './imagecontainer'

const Section1 = (props) => {
    
    return (
        <div className='h-full w-100% '>
            <Navbar />
            <div className='flex justify-between  h-screen items-center p-10     '>

                <Lefttext />
                <Imagecontainer users={props.users} />



            </div>
        </div>
    )
}

export default Section1