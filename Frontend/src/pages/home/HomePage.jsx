import {useRouter } from 'next/router'
import React,{useEffect} from 'next/router'

export default function HomePage(){
const router =useRouter();
const [isTokenThere,setIsTokenThere]=React.useState(false)

useEffect(()=>{
  if(localStorage.getItem('token')==null){
    router.push("/login")
  }
  setIsTokenThere(true)
})

useEffect(()=>{
  if(isTokenThere){
    
  }
})

}