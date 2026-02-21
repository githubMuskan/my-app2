import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import About from './pagesBasics/About';
import Contact, { contactData } from './pagesBasics/Contact';
import Home from './pagesBasics/Home';
import AppLayout from './components/layouts/AppLayout';
import { ErrorPage404 } from './pagesBasics/ErrorPage404';
import Movies from './pagesBasics/Movies';
import { getAPIdata } from './api/GetApiData';
import MovieCardDetails from './components/UI/MovieCardDetails';
import { getMoviedata } from './api/GetMovieData';
function App() {
  const router= createBrowserRouter([
    {
      path:"/",
      element: <AppLayout />,
      errorElement: <ErrorPage404 />,
      children:[
        {
          path: "/",
          element: <Home />,
          index: 0
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/contact",
          element: <Contact />,
          action: contactData
        },
        {
          path: "/movies",
          loader: getAPIdata,
          // loader help the api data loads at the same time when the webpage load initially not at the time after the entire page renders it works over useeffect hook
          element: <Movies/>,
        },
        {
          // dynamic route creating here :movieID
          path:"/movies/:movieID",
          loader:getMoviedata,
          element: <MovieCardDetails />
        }
      ],
    }
  ])

  return <RouterProvider router={router} />;
}

export default App
