import React from 'react'
import { NavLink } from 'react-router-dom'


// NavLink helps to prevent refresh of page if we click on link but using <a> make refersh entire page again and again
// to=' ' it contain path link
// const Header = () => {
//   return (
//     <div className='navDiv'>
//       <div>MUSKAN GARG</div>
//       <div>
//         <ul className='navUL'>
//             <li> <NavLink to="/">Home</NavLink> </li>
//             <li><NavLink to="/about">About</NavLink></li>
//             <li><NavLink to="/movies">Movies</NavLink></li>
//             <li><NavLink to="/contact">Contact</NavLink></li>
//         </ul>
//       </div>
//     </div>
//   )
// }



export const Header = () => {
  const getNavLinkStyle = ({ isActive }) => {
    return {
      color: isActive ? "green" : "black",
    };
  };

  return (
    <>
      <header className="section-navbar">
        <section className="top_txt">
          <div className="head container">
            <div className="head_txt">
              <p>Get Thapa Membership, 30-day return or refund guarantee.</p>
            </div>
            <div className="sing_in_up">
              <NavLink to="# ">SIGN IN</NavLink>
              <NavLink to="# ">SIGN UP</NavLink>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="navbar-brand">
            <NavLink to="index">
              <p>MuskanWeb</p>
            </NavLink>
          </div>

          <nav className="navbar">
            <ul>
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                      isActive ? "nav-link active" : "nav-link"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/about"
                  style={({ isActive }) => {
                    return {
                        color: isActive ? "blue" : "black",
                      };
                  }}
                >
                  about
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/movies"
                  className="nav-link"
                  style={getNavLinkStyle}
                >
                  movies
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                      isActive ? "nav-link active" : "nav-link"
                  }
                >
                  contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};
export default Header