import React from 'react'

const RightCardContent = (props) => {
    console.log(props)
    return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white h-10 w-10
             justify-center items-center rounded-full flex
            text-xl font-semibold'>
                {props.count+1}
            </h2>
            <div>
                <p className=' text-shadow-2xs text-lg leading-normal text-white mb-10'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate expedita eaque maiores repudiandae error alias.
                </p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className=' text-white font-semibold px-8 py-2 rounded-full'>
                        {props.users.tag}
                    </button>
                    <button style={{backgroundColor:props.color}} className=' text-white font-semibold px-4 py-2 rounded-full'>
                        <i className="ri-arrow-right-line"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
