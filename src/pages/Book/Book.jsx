import React from "react";
import { Link } from "react-router";
const Book = ({ data }) => {
  const { image } = data;
  return (
    <Link to={`/bookDetails/${data?.bookId}`} className="cursor-pointer">
      <div className="mb-10">
        <div className="card shadow-lg ">
          <figure className=" ">
            <img className="max-h-64 " src={image} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="font-bold text-2xl text-center ">{data?.bookName}</h2>
            <p className="text-xl font-semibold">By: {data?.author}</p>
            <div className="max-h-[230px] overflow-y-auto">
              <p className="my-2 text-gray-600 ">{data?.review}</p>
            </div>
            <div className="card-actions ">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>

          <hr className="w-[20rem] mx-auto text-gray-900" />
          <div className="flex justify-between p-5">
            <h1>{data.tags[0]}</h1>
            <h1>{data.rating}</h1>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
