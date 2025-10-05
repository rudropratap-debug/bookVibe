import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDb } from "../../../Utilities/addToDb";

const BookDetails = () => {
  const { id } = useParams();

  const bookId = parseInt(id);
  const data = useLoaderData();
  // console.log(data);
  const singleBookData = data.find((book) => book.bookId === bookId);
  console.log(singleBookData);


  const handleMarkAsRead = id =>{
    addToStoredDb(id);
  }


  return (
    <div className="my-10 bg-red-400">
      <div className="flex justify-evenly  shadow-xl p-10 items-center">
        <figure className=" rounded-2xl  bg-gray-200 p-5 flex items-center justify-center w-[500px] h-[600px]">
          <img
            className="max-h-[500px]  "
            src={singleBookData.image}
            alt="Album"
          />
        </figure>
        <div className="">
          <div className="card-body">
            <h2 className="card-title font-bold text-2xl">{singleBookData.bookName}</h2>
            <h1 className="mb-5 text-gray-600 font-semibold">By : {singleBookData.author}</h1>
            <hr className="mb-1"/>
            <h1 className="mb-1 text-2xl">{singleBookData.category}</h1>
            <hr className="mb-1" />
            <p className="max-w-[400px] text-gray-400 max-h-[100px] overflow-y-scroll"><span className="font-bold text-black">Review:</span> {singleBookData.review}</p>
            <div className="flex gap-10 mt-5 justify-center items-center">
              <p className="font-bold text-xl">Tags:</p>
              {singleBookData.tags.map((tag) => (
                <p className="bg-green-100 text-center p-1 rounded-sm text-[#23BE0A]">
                  {tag}
                </p>
              ))}
            </div>
            <hr className="my-5" />
          </div>
          
          <div>
            <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              
              <tbody>
                {/* row 1 */}
                <tr>
                  
                  <td>Number of pages</td>
                  <td>{singleBookData.totalPages}</td>
                </tr>
                {/* row 2 */}
                <tr>
                  
                  <td>Publisher</td>
                  <td>{singleBookData.publisher}</td>
                  
                </tr>
                {/* row 3 */}
                <tr>
                  
                  <td>Year of publishing</td>
                  <td>{singleBookData.yearOfPublishing}</td>
                  
                </tr>
                <tr>
                  
                  <td>Rating: </td>
                  <td>{singleBookData.rating}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex gap-5 mt-3">
            <button className="btn btn-outline">Mark as read</button>
            <button onClick={()=>handleMarkAsRead(id)} className="btn  bg-blue-400">Add to Wishlst</button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
