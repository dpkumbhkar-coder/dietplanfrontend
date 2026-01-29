import Input from "./ui/Input";
import AuthCard from './ui/AuthCard'
import Button from './ui/Button'
import React from 'react'
import { useState } from "react";
import { forgetpassword } from "../api/auth.api";
import { useNavigate } from "react-router-dom";

function Forgetpassword() {
    const [email , setEmail] =useState('')
    const navigate = useNavigate()
    
  const handelSubmit = async(e)=>{
    e.preventDefault();
   const res = await forgetpassword({email})
     alert(res.message)
     navigate('/login')

  }
  return (
       <AuthCard title={'forget password'}>
        <form onSubmit={handelSubmit} className="space-y-4">

           <Input 
           label={'Email'}
           placeholder={'Enter registred email'}
           name={'email'}
           value={email}
           onChange={(e)=>setEmail(e.target.value)}
           />
           <Button children="Send Link" type="submit" />
           </form>

       </AuthCard>
    
  )
}

export default Forgetpassword
