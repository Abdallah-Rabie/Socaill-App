import { Alert, Avatar, Button, Card, CardBody, CardFooter, CardHeader } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { AiOutlineLike } from 'react-icons/ai'
import { FaComment, FaShare } from 'react-icons/fa'
import { useParams } from 'react-router-dom'
import SingleComment from '../SingleComment/SingleComment'
import GetAllComment from '../GetAllComment/GetAllComment'

export default function PostsDetails() {

  let {id}= useParams()
  console.log(id);
  

  function GetPostDetail(){
     return axios.get(`https://route-posts.routemisr.com/posts/${id}` ,{headers:{
      token:localStorage.getItem('userToken')
     }})
  }

 let {data,isLoading, isError, isFetched, error}= useQuery({
    queryKey: ['PostDetails'],
    queryFn: GetPostDetail,
    select:(data)=>data?.data?.data?.post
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
  
  return <>
  
  <div className=''>
    <Card key={data?._id} className="max-3xl mx-auto mb-5">
 <CardHeader className="justify-between">
               <div className="flex gap-5">
                 <Avatar
                   isBordered
                   radius="full"
                   size="md"
                   src={
                     data?.user?.photo ||
                     "https://heroui.com/avatars/avatar-1.png"
                   }
                 />
                 <div className="flex flex-col gap-1 items-start justify-center">
                   <h4 className="text-small font-semibold leading-none text-default-600 mb-1">
                     {data?.user?.name}
                   </h4>
                   <h5 className="text-small tracking-tight text-default-400">
                     {new Date(data?.createdAt).toLocaleDateString('en-Us',{
                       month: 'long',
                       day: 'numeric',
                       year:'numeric'
                     })}
                   </h5>
                 </div>
               </div>
   
               <Button
                 className="bg-transparent text-foreground border-default-200"
                 color="primary"
                 radius="full"
                 size="sm"
                 variant="bordered"
               >
                 Follow
               </Button>
             </CardHeader>
                     
             <CardBody className="px-3 py-0 text-small text-default-400">
               <p>{data?.content}</p>
                 <h3 className=" text-[20px] text-black mb-4">
                     {data?.body}
                   </h3>
               {data?.image && <img src={data?.image} alt="post image" />}
             </CardBody>
   
             <CardFooter className="gap-3 justify-between">
               <div className="flex gap-1 items-center">
                 <AiOutlineLike />
                 <h5>Like</h5>
               </div>
               <div className="flex gap-1 items-center">
                 <FaComment />
                 <h5>Comment</h5>
               </div>
               <div className="flex gap-1 items-center">
                 <FaShare />
                 <h5>Share</h5>
               </div>
             </CardFooter>
    </Card>
     

<GetAllComment id={data?.id}/>

  </div>
  
  
  </>
}
