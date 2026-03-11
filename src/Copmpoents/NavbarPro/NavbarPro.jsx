import React, { useContext } from 'react'
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,

  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../Context/UserContext';


export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};


export default function NavbarPro() {

  let {token ,setToken} =useContext(UserContext)
  let navigate =useNavigate()
  
  function LogOut(){
    setToken(null)
    navigate('/login')
    localStorage.removeItem('userToken')
  }
  return <>
  
   <Navbar>
      <NavbarBrand>
        <AcmeLogo />
        <h5 className="font-bold text-inherit">SocailApp</h5>
      </NavbarBrand>

<div className="bg-red-70 flex justify-between items-center gap-4">
           <Link to={'/'} className="font-bold text-inherit">Home</Link>
            
           <h1 className='font-bold text-inherit'><Link to={'/Profile'}>profile</Link></h1>
</div>
        
      <NavbarContent as="div" justify="end">
        {token==null? <>
           <Link className='bg-blue-600 p-[5px] rounded-2xl' to={'/register'}>Register</Link>
        <Link className='bg-blue-600 p-[5px] rounded-2xl' to={'/Login'}>Login</Link>
        
        </> : <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" ></DropdownItem>

   

            <DropdownItem key="logout" onClick={LogOut} color="danger">
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>}
     
       
      </NavbarContent>
    </Navbar>
  
  
  
  </>
}
