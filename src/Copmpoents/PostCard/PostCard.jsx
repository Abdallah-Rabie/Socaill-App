import {Card, CardHeader, CardBody, CardFooter, Avatar, Button, Alert,} from "@heroui/react";
import React, { use, useRef } from 'react'
import { AiOutlineLike } from "react-icons/ai";
import { FaComment, FaShare } from "react-icons/fa";
import SingleComment from "../SingleComment/SingleComment";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from 'axios'


export default function PostCard({post}) {
    console.log(post);
   const CommentInput = useRef(null)

   console.log(CommentInput?.current?.value);

   function createComment(){
    const CommentData={
        content:CommentInput.current.value,
        post: post._id
    }

    return axios.post(`https://route-posts.routemisr.com/posts/${post._id}/comments`,CommentData,{headers:{
      token:localStorage.getItem('userToken')
    }})
    console.log('comment home',data);
   }


   const  {isPending ,mutate}  =  useMutation({
      // mutationKey:['getcomment']
      mutationFn: createComment,

      onSuccess :function(data){
        console.log('success', data);
        
      },

      onError : function(error){
          console.log('error', error);
      }
    })
  return <>
  
   <Card key={post._id} className="max-3xl mx-auto mb-5">
     <Link to={`PostDetails/${post?.id}`}>
            
             <CardHeader className="justify-between">
            <div className="flex gap-5">
              
              <Avatar
                isBordered
                radius="full"
                size="md"
                src={
                  post.user?.photo ||
                  "https://heroui.com/avatars/avatar-1.png"
                }
              />
              <div className="flex flex-col gap-1 items-start justify-center">
                <h4 className="text-small font-semibold leading-none text-default-600 mb-1">
                  {post.user?.name}
                </h4>
                <h5 className="text-small tracking-tight text-default-400">
                  {new Date(post.createdAt).toLocaleDateString('en-Us',{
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
            <p>{post.content}</p>
              <h3 className=" text-[20px] text-black mb-4">
                  {post.body}
                </h3>
            {post.image && <img src={post.image} alt="post image" />}
          </CardBody>

          <CardFooter className="gap-3 justify-between">
            <div className="flex gap-1 items-center">
              <AiOutlineLike />
              <h5>Like</h5>
            </div>
            <div className="flex gap-1 items-center">
                <span>{post?.commentsCount}</span>
              <FaComment />
              <h5>Comment</h5>
            </div>
            <div className="flex gap-1 items-center">
              <FaShare />
              <h5>Share</h5>
            </div>
          </CardFooter>
             </Link>
                  <div className="flex gap-4 w-full p-2 items-center">
                    <input ref={CommentInput} className="w-full border p-3 rounded-2xl" placeholder="Enter your Comment" type="text" />
                    
                    <Button onClick={mutate} className="bg-cyan-600">comment</Button>
                  </div>

  
          {post?.topComment &&  <SingleComment comment={post.topComment}/>}
           



        </Card>
  
  
  
  </>
}
