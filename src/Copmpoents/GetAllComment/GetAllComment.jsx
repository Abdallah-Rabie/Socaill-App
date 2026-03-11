import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import SingleComment from '../SingleComment/SingleComment';

export default function GetAllComment({id}) {
    console.log(id);
    
     function GetAllComment(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,{headers:{
            token:localStorage.getItem('userToken')
        }})
     }
   let{data,} = useQuery({
        queryKey:['GetAllComment'],
        queryFn:GetAllComment,
        select:(data)=>data?.data?.data?.comments,
    })
    console.log(data);
    
  return (
  <>
  
  {data?.map((comment)=> <SingleComment comment={comment}/>)}
  
  </>
  )
}
