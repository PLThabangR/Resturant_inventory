import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {toast} from 'sonner'
import { errorStyle } from '../Toast';


interface ProtectedProps {
    children: React.ReactNode
}


const Protected = ({children}:ProtectedProps) => {
    const navigate = useNavigate()

    const [isAuthenticated] = useState<string>(() => {
      const userToken = localStorage.getItem("token");
      return userToken ? userToken : "";
    });

    useEffect(()=>{
        if(!isAuthenticated){
            toast.error("You are not logged in",{
                style: errorStyle,
                duration: 5000,
            })
            navigate('/login')
        }
    },[isAuthenticated,navigate])

  return (
    <div>
        {children}
    </div>
  )
}

export default Protected