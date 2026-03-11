import React from 'react'

export default function SingleComment({comment}) {
if (!comment) return null;

  console.log("Comment Data:", comment);
    console.log(comment);

    const { content, createdAt, commentCreator } = comment;
    const { name, photo, username } = commentCreator

    console.log(commentCreator);
    
    
  return (
       <div className='ms-5 flex gap-4 bg-slate-300 my-4 rounded-2xl items-center' >
 
 <div className="">
 <img className='w-10 rounded-2xl' src={photo} />

 </div>

 <div className="">
    <div className="flex gap-3 items-center">
                <h3>{name}</h3>
      <p className='bg-brand-medium p-1 rounded-2xl'>{new Date(createdAt).toLocaleDateString('en-Us',{
        month:'long',
        day:'numeric',
        year:'numeric'
      })}</p>
    </div>


     <p>{content}</p>
      {/* <p>{username}</p> */}
 </div>
    </div>
  )
}



   