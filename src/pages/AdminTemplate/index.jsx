import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from './_component/Navbar';
import {useSelector} from "react-redux";
import {Navigate} from "react-router-dom"
const AdminTemplate = () => {
  const authState = useSelector((state)=> state.authReducer);
  const {data} = authState;

  if(!data){
    return <Navigate to="/auth"></Navigate>
  }

  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  )
}

export default AdminTemplate;