import React from 'react'
import { NavLink } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Card = ({data}) => {
  const {Title, Year, Poster,imdbID}=data;
  return (
    <div className='pb-5'>
      <div>
        <img src={Poster} alt="no" height="400px"/>
      </div>
      <div>
        <h4>{Title}</h4>
        {Year}
      </div>
      <NavLink to={`/movies/${imdbID}`}><button>watch details</button></NavLink>
      
    </div>
  )
}

export default Card
