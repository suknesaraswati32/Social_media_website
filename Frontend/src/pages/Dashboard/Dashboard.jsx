import {useRouter } from 'next/router'
import React,{useEffect} from 'next/router'
import {useDispatch,useSelector} from 'react-redux'
export default function Dashboard(){
const router =useRouter();
const dispatch=useDispatch()
const authState=useSelector((state)=>state.auth)
const [isTokenThere,setIsTokenThere]=React.useState(false)

useEffect(()=>{
  if(localStorage.getItem('token')==null){
    router.push("/login")
  }
  setIsTokenThere(true)
})

useEffect(()=>{
  if(isTokenThere){
    dispatch(getAllPosts())
    dispatch(getAboutUser({token:localStorage.getItem('token')}))
  }
},[isTokenThere])


return (
    <div>
     {authState.profileFetched && 
     <div>
      Hey {authState.user.userId.name}
      </div>
      }
    </div>
)
}