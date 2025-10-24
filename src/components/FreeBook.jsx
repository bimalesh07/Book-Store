import React from 'react'
import list from '../../public/list.json'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cart from './Cart';

const FreeBook = () => {
    const filerdata = list.filter((data)=>data.category ==='Free')
    
    var settings = {
       dots: true,
       infinite: false,
       speed: 500,
       slidesToShow: 3,
       slidesToScroll: 4,
       initialSlide: 0,
       responsive: [
         {
           breakpoint: 1024,
           settings: {
             slidesToShow: 3,
             slidesToScroll: 3,
             infinite: true,
             dots: true,
             
           },
         },
         {
           breakpoint: 600,
           settings: {
             slidesToShow: 1,
             slidesToScroll: 2,
             initialSlide: 2,
           },
         },
         {
           breakpoint: 480,
           settings: {
             slidesToShow: 1,
             slidesToScroll: 1,
           },
         },
       ],
     };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-bold text-xl pb-2">Offer Free Courses</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt,
            voluptates pariatur assumenda distinctio nihil, sequi facere cumque
            tempora, praesentium ipsam sit quis alias id ratione quidem
            consequatur obcaecati aliquam vitae?
          </p>
        </div>
      </div>
      <div>
        <Slider {...settings}>
            {filerdata.map((item)=>(
            <Cart item={item}/>
            ))}
        </Slider>
      </div>
    </>
  );
}

export default FreeBook