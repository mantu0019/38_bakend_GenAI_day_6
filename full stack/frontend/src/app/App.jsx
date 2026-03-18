import { RouterProvider } from "react-router-dom"
import { router } from "./app.routes"
import { useAuth } from "../features/auth/hooks/userAuth"
import { useEffect } from "react"

 
const App = () => {

 const auth = useAuth()
 
 useEffect(() => {
  auth.getMeHandler();
}, []);

  return (
    <div className=' h-screen w-screen'>
     <RouterProvider router={router}/>
 
 

      </div>
   
  )
}

export default App