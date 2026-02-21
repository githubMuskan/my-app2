import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet, useNavigation } from 'react-router-dom'
import Loader from '../UI/Loader'

// Outlet component ->
// It is predefined in react-router-dom which help to get the childern data accordingly 
// which are given in App.jsx component and 
// header and footer data will remain same only outline data will change when we change the page url
const AppLayout = () => {
  const navigation=useNavigation();
  if(navigation.state==='loading')return <Loader />
  return (
    <>
      <Header />
      <Outlet /> 
      <Footer />
    </>
  )
}

export default AppLayout
