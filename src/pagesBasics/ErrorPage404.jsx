import { NavLink, useNavigate, useRouteError } from "react-router-dom";

export const ErrorPage404=()=>{
    // to check which kind of error occor we use useRouteError hook
    const e=useRouteError() ;
    console.log(e);

    // this hook help to handle the path for exapmle going back to the privious page
    const navigate=useNavigate();
    const handleGoBack=()=>{
        // navigate("/");
        navigate(-1) // help to go back also when we go through multiple pages and you don't want to go to home page directly and want to go back to privious page so use (-1)
    }
   return (
    <>
    <h1>error 404 occur</h1>
    <NavLink to="/"> back to home page</NavLink>
    <button onClick={handleGoBack}>go back to privious page</button>
    </>
   );
}