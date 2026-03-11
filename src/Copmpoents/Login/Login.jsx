import React, { useContext, useState } from "react";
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
import { UserContext } from "../Context/UserContext";




export default function Login() {
  let {setToken} =useContext(UserContext)



  const [isLoading, setIsLoading] = useState(false)

  let Navigate = useNavigate()
  let schema = z.object({

    email:z.email("invalid email"),
    password:z.string().regex(/^(?=.*?[A-Z])(?=.*[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ ,"اكتب كلمه السر صح"),
  })

  let form = useForm({
      mode:"onBlur",
    email: "",
    password: "",
  
    resolver:zodResolver(schema)
  });

  console.log(form);
  let { register, handleSubmit ,formState } = form;
  let { name, onBlur, onChange, ref } = register("email");

  async function Login(values) {
    console.log(values);

    // console.log("hello");

    try {
      setIsLoading(true)
   let  response = await  axios.post('https://route-posts.routemisr.com/users/signin' ,values,{
    headers:{
     "Content-Type" :"application/json"
    }
   }

   );
   console.log(response.data);
   localStorage.setItem('userToken', response?.data?.data?.token)
   
   
  setToken(response?.data?.data?.token)

   if(response?.data?.message=="signed in successfully"){
    Swal.fire({
  title: 'success❤✅✅',
  text: response.data.message,
  icon: 'success',
  confirmButtonText: 'ok'

}).then((result)=>{if(result.isConfirmed){
  setTimeout(()=>{
  
    Navigate('/')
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
          Login
        </h1>

        <form onSubmit={handleSubmit(Login)}>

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

          <div class="relative w-[60%] my-5 ms-[12%]">
         
            <button
              disabled={isLoading}
              onSubmit={Login}
              type="submit"
              className={`bg-blue-600 p-3 rounded-2xl text-white" ${isLoading==true? "cursor-not-allowed opacity-50": "cursor-pointer" }`}
            >
              {isLoading ? <FaSpinner className="animate-spin"/> : "Login"}
            </button>
            <span className="mx-3">
              have a account{" "}
              <Link to="/register" className="font-semibold text-blue-500">
                Register now
              </Link>
            </span>
          </div>
        </form>
      </div>
    </>
  );
}
