import React from 'react'
import { NavLink, useLoaderData, useParams } from 'react-router-dom'

const MovieCardDetails = () => {
  // const param=useParams();
  // console.log(param);
  const MovieData=useLoaderData();
  console.group(MovieData);
  const {Title,imdbRating,Writer,Actors,Awards,BoxOffice,Director,Language,Poster,Released,Runtime}=MovieData;
  const timeMin=Runtime.replace("min","");
  const hour=Math.floor(timeMin/60);
  const min=timeMin%60;
  const RuntimeHourMin=`${hour}h ${min}m`;
  return (
    <div>
      <h1>movies {Title} Details</h1>
      <div className='container'>
        <div className="row row-cols-2">
          <div className="col">
            <img src={Poster} alt="no" />
          </div>
          <div className='col'>
            <p><b>title: </b>{Title}</p>
            <p><b>writer: </b>{Writer}</p>
            <p><b>Actors: </b>{Actors}</p>
            <p><b>Released Date: </b>{Released}</p>
            <p><b>BoxOffice : </b>{BoxOffice}</p>
            <p><b>Director: </b>{Director}</p>
            <p><b>Language: </b>{Language}</p>
            <p><b>Awards: </b>{Awards}</p>
            <p><b>length of movie: </b>{RuntimeHourMin}</p>
            <p><b>imbdRating: </b>{imdbRating}</p>
            <NavLink to="/movies"><button>go back</button></NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCardDetails
