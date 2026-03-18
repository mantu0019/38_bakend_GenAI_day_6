import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/chatUse';
 

const Dashboard = () => {
  const chat  = useChat();

  const user = useSelector(state =>state.auth.user);
  console.log("dashboard",user)
   
  useEffect(()=>{
     
 chat.initializeSocketConnectionio();
  },[])
  
  
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard