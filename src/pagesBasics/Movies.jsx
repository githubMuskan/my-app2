import React from 'react'
import { useLoaderData } from 'react-router-dom'
import Card from '../components/UI/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Movies = () => {
  const movieData=useLoaderData(); // this hook provides the value returned from your route loader.
  console.log(movieData);
  return (
    <div className='container'>
      <ul className='row row-cols-3'>
        {movieData.Search.map((value)=>{
            return <Card key={value.imdbID} data={value} />;
        })}
      </ul>
    </div>
  )
}

export default Movies
