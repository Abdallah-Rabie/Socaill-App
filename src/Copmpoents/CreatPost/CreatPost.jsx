import React, { useState } from 'react'
import { HiOutlinePhotograph } from "react-icons/hi";
import { BsEmojiSmile } from "react-icons/bs";
import { IoSend } from "react-icons/io5";
import { Mutation, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import axios from 'axios';

export default function CreatPost() {

const [image, setImage] = useState('')
const [body, setBody] = useState('')
const [imagsrc, setImagSrc] = useState('')

const queryclient= useQueryClient()

 const CreatingPost =(formData)=>{
  return axios.post(`https://route-posts.routemisr.com/posts`,formData,{headers:{
    token:localStorage.getItem('userToken')
  }})
 }


const {mutate}=  useMutation({
    mutationKey:['addPost'],
    mutationFn:CreatingPost,
    onMutate:()=>{
    const x=  toast.loading('posting')
    return {x}
    },
    onSuccess:(data, variables, context)=>{
      toast.dismiss(context.x)
      toast.success('post Added Successfully')
      clearData()
      queryclient.invalidateQueries({
        queryKey:['getAllPosts']
      })
      queryclient.invalidateQueries({
        queryKey:['getProfile']
      })
    },
    onError:()=>{
      toast.error('This is an error!');
    }
  })
   

  function HandelData(e){
    console.log(e.target.files[0]);
    const file=e.target.files[0]
    
    if(file){
      setImagSrc(URL.createObjectURL(file))
      setImage(file)
  
    }
  }
  
  function HandelAddData(){
   
   const formData =new FormData()
    if(body){
      formData.append('body',body)
    }
    if(image){
      formData.append('image',image)
    }
    mutate(formData)
  }

  function clearData(){
    setImage(null)
    setBody('')
    setImagSrc('')
  }
  return (
    <>
    


    <div className="max-w-2xl mx-auto mt-10 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden my-4">
      <div className="p-4">
      
        <textarea
          placeholder="What's on your mind"
          value={body}
          onChange={(e)=>setBody(e.target.value)}
          className="w-full h-32 p-4 bg-[#F8FAFC] border border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-gray-700 placeholder-gray-400 transition-all" ></textarea>
      </div>

      <div className="border-t border-gray-100 my-1"></div>


      <div className="flex items-center justify-between p-4 bg-white">


        <img src={imagsrc} alt="" />
      </div>

        <div className="flex items-center  gap-10">

     <label className="flex items-center gap-2 text-gray-600 hover:bg-gray-50 p-2 rounded-lg transition-colors group cursor-pointer">
    <input type="file" onChange={HandelData} className="hidden"  accept="image/*,video/*" />
    <HiOutlinePhotograph className="w-6 h-6 text-[#10B981]" />

    <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700">
      Photo/video
    </span>
     </label>


      <button className="flex items-center gap-2 text-gray-600 hover:bg-gray-50 p-2 rounded-lg transition-colors group">
        <BsEmojiSmile className="w-5 h-5 text-[#F59E0B]" />
        <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700">
          Feeling/activity
        </span>
      </button>
      

        <button onClick={HandelAddData} className="bg-[#70A5F9] hover:bg-[#5a94f0] text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-md shadow-blue-100 transition-all active:scale-95 cursor-pointer">
          Post
          <IoSend className="w-4 h-4 rotate-[0deg] " />
        </button>
        
      </div>


    </div>
    
    
    
    
    </>
  )
}
