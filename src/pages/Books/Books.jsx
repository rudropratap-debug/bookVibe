import React, { Suspense, useEffect, useState } from 'react';
import { data } from 'react-router';
import Book from '../Book/Book';

const Books = ({booksData}) => {
    // const [allBooks,setAllBooks] = useState([])

    // useEffect(() => {
    //     fetch("booksData.json")
    //     .then(res => res.json())
    //     .then(data => setAllBooks(data))
    // },[])
    

    return (
        <div className=''>
            <h1 className='text-center text-3xl font-bold my-10'>Books</h1>
            <Suspense fallback = {<span>Loading......</span>}>
                <div className='grid grid-cols-1 p-10 space-y-5 lg:grid-cols-3 gap-10 '>
                {
                booksData?.map(data => <Book data ={data} ></Book>)
            }
            </div>
            </Suspense>
        </div>
    );
};

export default Books;