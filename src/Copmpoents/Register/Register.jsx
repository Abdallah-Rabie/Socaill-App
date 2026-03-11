import React, { useState } from "react";
import { Input } from "@heroui/input";
import { Button, ButtonGroup } from "@heroui/button";
import { data, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {zodResolver} from "@hookform/resolvers/zod"
import {Alert} from "@heroui/alert";
import axios from "axios";
import Swal from 'sweetalert2'
import {FaSpinner} from "react-icons/fa"





export default function Register() {
  const [isLoading, setIsLoading] = useState(false)
  let Navigate = useNavigate()
  let schema = z.object({
    name: z.string()
    .min(3, " اكتب الاسم اقل من 10 اول حرف كابتل")
    .max(10, "الاسم اكثر من 10"),

    email:z.email("invalid email"),
    password:z.string().regex(/^(?=.*?[A-Z])(?=.*[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ ,"اكتب الرقم السري من ارقام وحروف"),
    rePassword:z.string(), 
    dateOfBirth:z.string().regex(/^\d{4}-\d{2}-\d{2}$/,"اكتب التاريخ").refine((date)=>{
      const userdate =new Date(date)
      const now =new Date()
      now.setHours(0,0,0,0)
      return userdate < now 
    } ,"cant"),

gender: z.enum(["male","female"] ,"اختار ")




  }).refine((obj)=>obj.password === obj.rePassword ,{
    message:"اكتب نفس كلمة السر",
    path:['rePassword']
  })

  let form = useForm({
    mode:"onBlur",
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: "",
    gender: "",

    resolver:zodResolver(schema)
  });

  console.log(form);
  let { register, handleSubmit ,formState } = form;
  let { name, onBlur, onChange, ref } = register("email");

  async function handel(values) {
    console.log(values);

    // console.log("hello");

    try {
      setIsLoading(true)
   let  response = await  axios.post('https://route-posts.routemisr.com/users/signup' ,values,{
    headers:{
        "Content-Type": "application/json",
    }
   }
    

   );
   console.log(response);

   if (response.data.message=="account created"){

   localStorage.setItem("token", response.data.token);

    Swal.fire({
  title: 'success❤✅✅',
  text: response.data.message,
  icon: 'success',
  confirmButtonText: 'ok'

}).then((result)=>{if(result.isConfirmed){
  setTimeout(()=>{
  
    Navigate ('/login')
  },2000)
}})

   }
    } catch (error) {
      console.log("Error Message:", error.response.data.error);
  console.log("Full Error Object:", error.response);
  Swal.fire({
  title: 'Error!',
  text: error.response.data.error,
  icon: 'error',
  confirmButtonText: 'close'
})

    }finally{
       setIsLoading(false) 
    }
  }
  return (
    <>
      <div className="text-center">
        <h1 className="text-blue-600 p-5 text-center text-[200%] font-semibold">
          Register
        </h1>

        <form onSubmit={handleSubmit(handel)}>

          <div class="relative w-[50%] my-5 mx-auto">
            <input
              {...register("name")}
              type="text"
              id="name"
              class="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              for="name"
              class="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
            >
              Enter your name
            </label>
             {formState.errors.name && ( <Alert color="danger" title={formState.errors.name.message} />)}
          </div>

          <div class="relative w-[50%] my-5 mx-auto">
            <input
              {...register("email")}
              type="email"
              id="email"
              class="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              for="email"
              class="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
            >
              Enter your email
            </label>
           
             {formState.errors.email && ( <Alert color="danger" title={formState.errors.email.message} />)}
          </div>

          <div class="relative w-[50%] my-5 mx-auto">
            <input
              {...register("password")}
              type="password"
              id="password"
              class="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              for="password"
              class="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
            >
              Enter your password
            </label>
             {formState.errors.password && ( <Alert color="danger" title={formState.errors.password.message} />)}
          </div>

          <div class="relative w-[50%] my-5 mx-auto">
            <input
              {...register("rePassword")}
              type="password"
              id="rePassword"
              class="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              for="rePassword"
              class="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
            >
              Enter your rePassword
            </label>
             {formState.errors.rePassword && ( <Alert color="danger" title={formState.errors.rePassword.message} />)}
          </div>

          <div class="relative w-[50%] my-5 mx-auto">
            <input
              {...register("dateOfBirth")}
              type="date"
              id="dateOfBirth"
              class="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              for="dateOfBirth"
              class="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
            >
              Enter your dateOfBirth
            </label>
             {formState.errors.dateOfBirth && ( <Alert color="danger" title={formState.errors.dateOfBirth.message} />)}
          </div>

          <div class="relative w-[50%] my-5 mx-auto flex gap-2">

            <div className="flex items-center mb-4">
              <input
                id="male"
                type="radio"
                value="male"
                {...register("gender")}
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              />
              <label
                htmlFor="male"
                className="select-none ms-2 text-sm font-medium text-heading"
              >
                male
              </label>
            </div>

            <div className="flex items-center mb-4">
              <input
                id="female"
                type="radio"
                value="female"
                {...register("gender")}
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              />
              <label
                htmlFor="female"
                className="select-none ms-2 text-sm font-medium text-heading"
              >
                female
              </label>
            </div>
             {formState.errors.gender && ( <Alert color="danger" title={formState.errors.gender.message} />)}
          </div>

          <div class="relative w-[60%] my-5 ms-[12%]">
            {/* <Button type="submit" color="primary">Primary</Button> */}
            <button
              disabled={isLoading}
              onSubmit={handel}
              type="submit"
              className={`bg-blue-600 p-3 rounded-2xl text-white" ${isLoading==true? "cursor-not-allowed opacity-50": "cursor-pointer" }`}
            >
              {isLoading ? <FaSpinner className="animate-spin"/> : "Register"}
            </button>
            <span className="mx-3">
              have a account{" "}
              <Link to="/login" className="font-semibold text-blue-500">
                login now
              </Link>
            </span>
          </div>
        </form>
      </div>
    </>
  );
}
