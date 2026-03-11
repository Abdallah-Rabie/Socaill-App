import React from 'react'
import { FaUserCircle } from "react-icons/fa";

import { HiOutlineCalendar } from "react-icons/hi2";
import { MdEmail } from "react-icons/md";

export default function PostProfile({data}) {
    console.log('profileData',data);
    
  return (
    <>
    
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-1">
  <div className="h-[250px] bg-gradient-to-r from-[#4E66FF] to-[#D46FFF] rounded-t-3xl relative">
    {/* <svg className="w-5 h-5 text-gray-800 absolute top-[180px] left-[850px]" fill="currentColor" viewBox="0 0 20 20">
      <path d="M14.73 17.653c-.11-.295-.236-.62-.363-.984l-2.003-5.698 4.231-.476a.71.71 0 00.384-1.218l-10-10A.71.71 0 006 0a.707.707 0 00-.5.207L.207 5.5a.71.71 0 00.177 1.157l5.378 2.016-1.928 6.75a.71.71 0 001.27.53l9.626-9.626c.21-.21.21-.55 0-.76L6.1 2.21l8.63 8.63 2.0 5.69c.142.4.4.63.744.7s.7-.1.88-.47L14.73 17.65Z" />
    </svg> */}
  </div>


  <div className="flex flex-col md:flex-row p-8 pt-0 -mt-[60px] justify-between items-center">

    <div className="relative w-[150px] h-[150px] md:w-[180px] md:h-[180px] bg-white rounded-full p-2 shadow-2xl">

       <img src={data?.photo} alt={data?.name} className="w-full h-full rounded-full object-cover" />

      <div className="absolute bottom-4 right-4 w-7 h-7  rounded-full border-4 border-white shadow-md" />
    </div>
    
    <div className=" ">
      <button className="bg-[#1D60FD] hover:bg-[#1650D8] text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all text-sm flex items-center gap-2">
        Edit Profile
      </button>
    </div>
  </div>


  <div className="px-2 pb-12">

    <div className="mt-4 md:mt-0">
      <h1 className="text-4xl font-bold text-gray-950">{data?.name}</h1>
      <p className="text-sm font-semibold text-[#1D60FD] tracking-wider mt-2">VERIFIED MEMBER</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
      <div className="bg-[#F8FAFC] border border-gray-100 rounded-3xl p-6 flex items-center gap-3">
        <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100">
           <MdEmail  className='text-2xl'/>        </div>
        <div>
          <p className="block text-[11px] font-semibold text-gray-400 uppercase tracking-widest">Email</p>
          <p className="block text-base font-semibold text-gray-800">{data?.email}</p>
        </div>
      </div>


      <div className="bg-[#F8FAFC] border border-gray-100 rounded-3xl p-6 flex items-center gap-3">

        <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100">
          <FaUserCircle className='text-2xl'/>        </div>
        <div>
          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-widest">GENDER</span>
          <span className="block text-base font-semibold text-gray-800">{data?.gender}</span>
        </div>
      </div>


      <div className="bg-[#F8FAFC] border border-gray-100 rounded-3xl p-6 flex items-center gap-3">
        <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100">
        <HiOutlineCalendar className='text-2xl'/>
        </div>


        <div>
          <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-widest">JOINED</span>
          <span className="block text-base font-semibold text-gray-800">{new Date(data?.createdAt).toLocaleDateString('en-Us',{
            month:'short',
            day:'numeric',
            year:'numeric'
          })}</span>
        </div>
      </div>
    </div>
  </div>
</div>
    
    </>
  )
}
