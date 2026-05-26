import React from 'react'
import Image from '../assets/image.jpg'
import {Bookmark} from 'lucide-react'
import {Play} from 'lucide-react'


const HeroBanner = () => {
  return (
    <div className = "text-white relative ">
      <img src = {Image} alt = "image" className= "w-full rounded-2xl object-center object-cover" />
      
      <div className = "flex space-x-2 md:space-x-4 absolute bottom-2 left-4 md:bottom-8 md:left-10 font-medium">
        <button className='flex justify-center items-center rounded-full py-3 px-4 bg-red-500 text-white' > <Play/>Watch Now</button>
        <button  className='flex justify-center items-center rounded-full py-3 px-4 bg-gray-200 text-red-500 hover:text-red-600' > < Bookmark/> Save for Later </button>
      </div>
    </div>
  )
}

export default HeroBanner
