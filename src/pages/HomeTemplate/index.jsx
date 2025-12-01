import React from 'react'
import { Outlet} from 'react-router-dom';
import Navbar from './_components/Navbar';
const HomeTemplate = () => {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet />
    </div>
  )
}

export default HomeTemplate;