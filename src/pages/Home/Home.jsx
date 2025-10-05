import React, { use, useEffect, useState } from 'react';
import Banner from '../../components/Banner/Banner';
import Books from '../Books/Books';
import { useLoaderData } from 'react-router';

const Home = () => {

    const [booksData,setBooksData] = useState([]);
    useEffect(() => {
        fetch("booksData.json")
        .then(res => res.json())
        .then(data => setBooksData(data));
    },[])

    console.log(booksData);
    return (
        <div>
            <Banner></Banner>
            <Books booksData={booksData}></Books>
        </div>
    );
};

export default Home;