import React from 'react'
import Navbar from '../NavbarPro/NavbarPro'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import NavbarPro from '../NavbarPro/NavbarPro'

export default function Layout() {
  return <>
  <NavbarPro/>
<div className="container w-[60%] mx-auto mt-3">
    
  <Outlet/>
</div>
  
  <Footer/>
  </>


}
