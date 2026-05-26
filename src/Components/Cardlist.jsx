import React from 'react'
import Download from '../assets/download.jpg'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Cardlist = () => {
    const data = [
        {   id: 1,
            title: "Movie 1",
            description: "This is the description for Movie 1",            
        },
        {   id: 2,
            title: "Movie 2",
            description: "This is the description for Movie 2",
        },
        {   id: 3,
            title: "Movie 3",
            description: "This is the description for Movie 3",
        },
        {   id: 4,
            title: "Movie 1",
            description: "This is the description for Movie 1",            
        },
        {   id: 5,
            title: "Movie 2",
            description: "This is the description for Movie 2",
        },
        {   id: 6,
            title: "Movie 3",
            description: "This is the description for Movie 3",
        },
        {   id: 7,
            title: "Movie 1",
            description: "This is the description for Movie 1",            
        },
        {   id: 8,
            title: "Movie 2",
            description: "This is the description for Movie 2",
        },
        {   id: 9,
            title: "Movie 3",
            description: "This is the description for Movie 3",
        },


    ]
  return (
    <div className = "text-white md:px-4">
      <h2 className = "text-lg font-medium  pt-10 pb-5">Upcoming Movies</h2>
      
        <Swiper slidesPreview={"auto" } spaceBetween={10} className = "mySwiper">
            {data.map((item, index ) => (
                <SwiperSlide key = {index} className="max-w-72">
          <img src = {Download} alt ='image' className= "h-44 w-full object-center object-cover"/>
          <p className="text-center text-2"> A very good movie</p>
        </SwiperSlide>
      ))}
    </Swiper>
    </div>
  )
}

export default Cardlist
