import React from 'react'
import {createBrowserRouter, RouterProvider } from "react-router-dom"
import Register from './Copmpoents/Register/Register'
import Notfound from './Copmpoents/Notfound/Notfound'
import Login from './Copmpoents/Login/Login'
import Layout from './Copmpoents/Layout/Layout'
import GetAllPosts from './Copmpoents/GetAllPostes/GetAllPosts'
import Home from './Copmpoents/Home/Home'
import Profile from './Copmpoents/Profile/Profile'
import UserContextProvider  from './Copmpoents/Context/UserContext'
import ProtectedRout from './Copmpoents/ProtectedRout/ProtectedRout'
import PublicRouter from './Copmpoents/PublicRouter/PublicRouter'
import {QueryClient,QueryClientProvider} from "@tanstack/react-query"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import PostsDetails from './Copmpoents/PostsDetails/PostsDetails'
import { Toaster } from 'react-hot-toast'; 
const query = new QueryClient()

const x = createBrowserRouter([
  {path :"" , element:<Layout/> , children:[
    {index:true, element:<ProtectedRout><Home/></ProtectedRout>},
    {path:'profile', element:<ProtectedRout><Profile/></ProtectedRout>},
    {path:'PostDetails/:id', element:<ProtectedRout><PostsDetails/></ProtectedRout>},
    {path:'register', element:<PublicRouter><Register/></PublicRouter>},
    { path:"login", element:<PublicRouter><Login/></PublicRouter>},
    {path:"getallposts" , element:<GetAllPosts/>},
    {path: "*", element:<Notfound/>},
  ]}
])






export default function App() {
  return <>
  <UserContextProvider>
  <QueryClientProvider client={query}>

  <RouterProvider router={x}></RouterProvider>
    <Toaster/>
  <ReactQueryDevtools/>
  </QueryClientProvider>
  </UserContextProvider>

  
  </>
    
 
}
