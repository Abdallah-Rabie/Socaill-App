import React, { useContext, useEffect, useEffectEvent, useState } from 'react'

import { AiOutlineLike } from "react-icons/ai";
import { FaComment, FaShare } from 'react-icons/fa';
import axios from 'axios';
import { UserContext } from '../Context/UserContext';
import { useQuery } from '@tanstack/react-query';
import SingleComment from '../SingleComment/SingleComment';
import PostCard from '../PostCard/PostCard';
import { Alert } from '@heroui/react';
import CreatPost from '../CreatPost/CreatPost';


export default function Home() {
  // const [Posts, setPosts] = useState([])
  // const [isloading, setIsloading] = useState(false)
  // const [isError, setIsError] = useState(null)

 const token = localStorage.getItem("userToken");


//  async function getallpostss(){

//   try {
//       setIsloading(true)
//       let {data} =await axios.get(`https://route-post.routemisr.com/posts`,{headers:{
//       Authorization: `Bearer ${token}`
//     }})

//     console.log(data.data.posts);
//    setPosts(data.data.posts)
    
//   } catch (error) {
//     setIsError(error.message)
//     console.log(error.message);
    
//   }finally{
//     setIsloading(false)
//   }
//   }
    
//   useEffect(() => {
   
//   getallpostss()
  
//   }, [])


// if(isError){
//   return    <Alert color={'danger'} title={isError} />
// }

// if(isloading==true){

//   return   <div className="spinner">
//   <div className="cube1"></div>
//   <div className="cube2"></div>
// </div>
// }







////////////////////////////////
function getAllPosts(){
    return axios.get(`https://route-posts.routemisr.com/posts`,{headers:{
       Authorization: `Bearer ${token}`
    }})
    // .then(res => res.data.data.posts)
}

const { data, isLoading, isError, error,}= useQuery({
  queryKey:['getAllPosts'],
  queryFn: getAllPosts,
  // staleTime :3000 
  select:(data)=>data?.data?.data?.posts
})
 console.log(data); 
  

  if(isLoading){
     return   <div className="spinner">
   <div className="cube1"></div>
   <div className="cube2"></div>
 </div>
  }

  if(isError){
     return    <Alert color={'danger'} title={error.message} />
  }
return (
  <>
  <CreatPost/>
 {data?.map((post) =>  (
 <PostCard key={post._id} post={post} />
   
      ))} 
    

 
  </>
)



}