import React from 'react';
import bannerImage from '../../assets/books.jpg'
const Banner = () => {
    return (
        <div className='my-20'>
            <div className="hero  flex justify-center items-center">
  <div className="hero-content flex-col lg:flex-row-reverse justify-center items-center">
    <img
      src={bannerImage}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div className='flex  flex-col gap-5'>
      <h1 className="text-5xl font-bold">Books to freshen up <br></br> your bookshelf</h1>
      <p className="max-w-[50%]">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
       
      </p>
      <div>
        <button className="btn  bg-green-500 font-bold text-lg">Get Started</button>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;