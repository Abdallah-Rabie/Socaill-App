import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import PostProfile from '../PostProfile/PostProfile'
import CreatPost from '../CreatPost/CreatPost'
import PostCard from '../PostCard/PostCard'

export default function Profile() {

function GetMyProfile(){
  return axios.get(`https://route-posts.routemisr.com/users/profile-data`,{headers:{
    token:localStorage.getItem('userToken')
  }})
}

 let{data}= useQuery({
    queryKey:['myProfile'],
    queryFn: GetMyProfile,
    select:(data)=>data?.data?.data?.user
  })


console.log(data);


function getmyProfile(){
  return axios.get(`https://route-posts.routemisr.com/users/${data?.id}/posts`,{headers:{
    token:localStorage.getItem('userToken')
  }})
}

const{data:userdata}= useQuery({
  queryKey:['getProfile'],
  queryFn: getmyProfile,
  select:(userdata)=>userdata?.data?.data?.posts
})

console.log('myprofile',userdata?.data?.data?.posts);

  return (
    <>
    
   <PostProfile data={data}/>
    <CreatPost/>
    {userdata?.map((post)=> <PostCard post={post}/>)}


    
    
    </>
    
  )
}

