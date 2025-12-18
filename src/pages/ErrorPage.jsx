import React from 'react'
import { NavLink,useRouteError } from 'react-router-dom'
const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <div>
      <h1>Oops! Page Not Found</h1>
      <h1>{error.status} - {error.statusText}</h1>
      <NavLink to="/"><button>Go Back to Home Page</button></NavLink>
    </div>
  )
}

export default ErrorPage
