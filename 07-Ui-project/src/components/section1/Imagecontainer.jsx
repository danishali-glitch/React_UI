import React from 'react'
import RightCard from './RightCard'

const Imagecontainer = (props) => {
  
    return (
        <div id='right' className='flex flex-nowrap gap-10 w-2/3 overflow-x-auto rounded-4xl   h-full   '>

            {props.users.map(function user(data,index ) {

                return <RightCard color={data.color} count={index} key={index} users={data} />

            })}



        </div>
    )
}

export default Imagecontainer